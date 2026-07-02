import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Mail, Lock, ArrowRight } from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

/**
 * Mapeia códigos de erro do Firebase para mensagens amigáveis em português.
 */
function getFirebaseErrorMessage(error: any): string {
  const code = error?.code || error?.message || '';

  const errorMap: Record<string, string> = {
    'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
      '⚙️ O aplicativo precisa ser configurado. As credenciais do Firebase não estão preenchidas no arquivo .env.',
    'auth/invalid-api-key':
      '⚙️ Chave de API do Firebase inválida. Verifique o arquivo .env.',
    'auth/wrong-password':
      '🔒 Senha incorreta. Verifique e tente novamente.',
    'auth/invalid-credential':
      '🔒 E-mail ou senha incorretos. Verifique seus dados e tente novamente.',
    'auth/user-not-found':
      '👤 Nenhuma conta encontrada com esse e-mail. Crie uma conta primeiro.',
    'auth/email-already-in-use':
      '📧 Esse e-mail já está cadastrado. Tente fazer login.',
    'auth/weak-password':
      '🔑 A senha precisa ter pelo menos 6 caracteres.',
    'auth/too-many-requests':
      '⏳ Muitas tentativas de login. Aguarde alguns minutos e tente novamente.',
    'auth/network-request-failed':
      '📡 Sem conexão com a internet. Verifique sua rede e tente novamente.',
    'auth/popup-closed-by-user':
      'Login cancelado. A janela de autenticação foi fechada.',
    'auth/popup-blocked':
      '🚫 Popup bloqueado pelo navegador. Permita popups e tente novamente.',
    'auth/invalid-email':
      '📧 Formato de e-mail inválido. Verifique o endereço digitado.',
    'auth/user-disabled':
      '🚫 Esta conta foi desativada. Entre em contato com o suporte.',
    'auth/operation-not-allowed':
      '⚙️ Este método de login não está habilitado. Contate o desenvolvedor.',
  };

  // Try matching by error code first, then by full message
  if (errorMap[code]) {
    return errorMap[code];
  }

  // Try partial match for codes embedded in messages
  for (const [key, message] of Object.entries(errorMap)) {
    if (code.includes(key) || (error?.message && error.message.includes(key))) {
      return message;
    }
  }

  // Fallback
  return `Ocorreu um erro inesperado. Tente novamente. (${code || 'desconhecido'})`;
}

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTraditionalLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setError('');
    setLoading(true);
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLoginSuccess();
    } catch (err: any) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onLoginSuccess();
    } catch (err: any) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0f16] via-[#141a29] to-[#0a0d14] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <AnimatePresence mode="wait">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full max-w-md glass-panel rounded-3xl p-8 relative shadow-[0_0_50px_rgba(168,85,247,0.1)] border border-white/10"
        >
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <Dumbbell size={32} />
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-extrabold tracking-tight text-white mb-2">
              FitFlow <span className="text-purple-400">PRO</span>
            </h2>
            <p className="text-gray-400 text-sm">Entre ou crie sua conta para continuar</p>
          </div>

          <form onSubmit={handleTraditionalLogin} className="space-y-4">
            <Input
              type="email"
              placeholder="Seu e-mail"
              icon={<Mail size={20} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Sua senha"
              icon={<Lock size={20} />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-300 text-sm text-center bg-red-500/10 p-3 rounded-xl border border-red-500/20 leading-relaxed"
              >
                {error}
              </motion.div>
            )}

            <Button
              type="submit"
              size="lg"
              fullWidth
              className="mt-2 py-4 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
              disabled={!email || !password || loading}
            >
              {loading ? 'Processando...' : (isRegistering ? 'Criar Conta' : 'Entrar')} 
              {!loading && <ArrowRight size={18} className="ml-2" />}
            </Button>
            
            <button 
              type="button"
              onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
              className="w-full text-center text-sm text-purple-400 hover:text-purple-300 transition-colors mt-2"
            >
              {isRegistering ? 'Já tenho uma conta. Entrar' : 'Não tem conta? Criar uma'}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">ou continue com</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="space-y-3">
            {/* Google OAuth Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-white font-medium shadow-sm hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Entrar com Google
            </button>

            {/* Apple OAuth Button - Mock for now as Firebase requires complex setup */}
            <button
              disabled={true}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-2xl bg-white/50 cursor-not-allowed transition-all text-black/50 font-semibold shadow-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.53.1 2.86.73 3.68 1.94-3.13 1.98-2.63 5.92.51 7.21-.73 1.77-1.63 3.51-2.77 3.82zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.4-2.12 4.41-3.74 4.25z" />
              </svg>
              Entrar com Apple (Em breve)
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
