import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

/**
 * Firebase configuration loaded from environment variables.
 * 
 * To configure, create a `.env` file in the project root with:
 *   VITE_FIREBASE_API_KEY=your_api_key
 *   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
 *   VITE_FIREBASE_PROJECT_ID=your_project_id
 *   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
 *   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
 *   VITE_FIREBASE_APP_ID=your_app_id
 * 
 * Get these values from: Firebase Console > Project Settings > General > Your Apps
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

// Validate that essential config values are present
const missingKeys = Object.entries(firebaseConfig)
  .filter(([_, value]) => !value || value.startsWith('YOUR_'))
  .map(([key]) => key);

if (missingKeys.length > 0) {
  console.error(
    `⚠️ Firebase: Configuração incompleta. Variáveis faltando: ${missingKeys.join(', ')}.\n` +
    `Crie um arquivo .env na raiz do projeto com as credenciais do Firebase.\n` +
    `Consulte .env.example para referência.`
  );
}

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let analytics: any;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  
  console.log('✅ Firebase inicializado com sucesso (Configuração Real).');
  
  // Analytics can only be used in browser environments
  if (typeof window !== 'undefined') {
    import('firebase/analytics').then(({ getAnalytics }) => {
      analytics = getAnalytics(app);
    });
  }
} catch (error) {
  console.error('❌ Erro ao inicializar Firebase (usando Fallback):', error);
  // Create a minimal app to prevent crashes - errors will surface at auth time
  const fallbackConfig = {
    apiKey: firebaseConfig.apiKey || 'fallback-api-key',
    authDomain: firebaseConfig.authDomain || 'fallback.firebaseapp.com',
    projectId: firebaseConfig.projectId || 'fallback-project',
    storageBucket: firebaseConfig.storageBucket || 'fallback.appspot.com',
    messagingSenderId: firebaseConfig.messagingSenderId || '123456',
    appId: firebaseConfig.appId || '1:123456:web:123456'
  };
  app = initializeApp(fallbackConfig, 'fallback');
  auth = getAuth(app);
  db = getFirestore(app);
}

export { auth, db, analytics };
