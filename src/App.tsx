import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Workout, Meal, Post, Gender, TrainingLocation, Goal, ActivityLevel, WeeklyMenu } from './types';
import { defaultProfile, defaultWorkouts, defaultMeals, defaultPosts } from './data';
import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Treinos from './components/Treinos';
import Alimentacao from './components/Alimentacao';
import Perfil from './components/Perfil';
import Comunidade from './components/Comunidade';
import BottomNav from './components/ui/BottomNav';
import type { NavTab } from './components/ui/BottomNav';
import { useToast } from './components/ui/Toast';
import { Dumbbell, Utensils, User, Users, RefreshCw } from 'lucide-react';

import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const NAV_TABS: NavTab[] = [
  { id: 'treino', label: 'Treino', icon: <Dumbbell size={20} /> },
  { id: 'alimentacao', label: 'Nutrição', icon: <Utensils size={20} /> },
  { id: 'perfil', label: 'Perfil', icon: <User size={20} /> },
  { id: 'comunidade', label: 'Feed', icon: <Users size={20} /> },
];

export default function App() {
  const { addToast } = useToast();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>(defaultWorkouts);
  const [meals, setMeals] = useState<Meal[]>(defaultMeals);
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenu | null>(null);
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [activeTab, setActiveTab] = useState<'treino' | 'alimentacao' | 'perfil' | 'comunidade'>('treino');
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Firebase Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        // Load user data from Firestore
        const userDocRef = doc(db, 'users', user.uid);
        try {
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.profile) setProfile(data.profile);
            
            if (data.workouts) {
              const parsedWorkouts = data.workouts;
              const currentIds = new Set(parsedWorkouts.map((w: Workout) => w.id));
              const missingWorkouts = defaultWorkouts.filter(w => !currentIds.has(w.id));
              
              let finalWorkouts = parsedWorkouts.filter((w: Workout) => w.id !== 'w1');
              if (missingWorkouts.length > 0 || finalWorkouts.length !== parsedWorkouts.length) {
                finalWorkouts = [...finalWorkouts, ...missingWorkouts];
                setWorkouts(finalWorkouts);
                await setDoc(userDocRef, { workouts: finalWorkouts }, { merge: true });
              } else {
                setWorkouts(finalWorkouts);
              }
            }
            if (data.meals) setMeals(data.meals);
            if (data.weeklyMenu) setWeeklyMenu(data.weeklyMenu);
            if (data.posts) setPosts(data.posts);
          }
        } catch (error) {
          console.error("Erro ao carregar dados:", error);
          addToast({ type: 'error', title: 'Erro de conexão', message: 'Não foi possível carregar os dados.' });
        }
      } else {
        setIsLoggedIn(false);
        setProfile(null);
      }
      setLoadingAuth(false);
    });

    return () => unsubscribe();
  }, [addToast]);

  // Firestore sync helper
  const syncToFirestore = async (data: any) => {
    if (auth.currentUser) {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      try {
        await setDoc(userDocRef, data, { merge: true });
      } catch (error) {
        console.error("Erro ao sincronizar:", error);
      }
    }
  };

  const saveProfileToStorage = (p: UserProfile | null) => {
    setProfile(p);
    if (p) syncToFirestore({ profile: p });
  };

  const saveWorkoutsToStorage = (w: Workout[]) => {
    setWorkouts(w);
    syncToFirestore({ workouts: w });
  };

  const saveMealsToStorage = (m: Meal[]) => {
    setMeals(m);
    syncToFirestore({ meals: m });
  };

  const saveWeeklyMenuToStorage = (menu: WeeklyMenu | null) => {
    setWeeklyMenu(menu);
    syncToFirestore({ weeklyMenu: menu });
  };

  const savePostsToStorage = (p: Post[]) => {
    setPosts(p);
    syncToFirestore({ posts: p });
  };

  // Workout Event Handlers
  const handleToggleExercise = (exerciseId: string) => {
    const currentExercise = workouts.flatMap(w => w.exercises).find(ex => ex.id === exerciseId);
    const isCompleting = currentExercise && !currentExercise.completed;

    const updated = workouts.map((w) => {
      const updatedExercises = w.exercises.map((ex) => {
        if (ex.id === exerciseId) {
          return { ...ex, completed: !ex.completed };
        }
        return ex;
      });

      const completedCount = updatedExercises.filter((e) => e.completed).length;
      const pct = Math.round((completedCount / updatedExercises.length) * 100);

      return {
        ...w,
        exercises: updatedExercises,
        completedPercentage: pct,
      };
    });
    saveWorkoutsToStorage(updated);

    if (profile && isCompleting) {
      const xpGain = 100;
      let newXp = profile.xp + xpGain;
      let newLevel = profile.level;
      let newXpNextLevel = profile.xpNextLevel;

      while (newXp >= newXpNextLevel) {
        newXp -= newXpNextLevel;
        newLevel += 1;
        newXpNextLevel = Math.round(newXpNextLevel * 1.15); 
        addToast({ type: 'success', title: `🎉 Nível ${newLevel}!`, message: 'Você subiu de nível! Continue assim!' });
      }

      saveProfileToStorage({ ...profile, xp: newXp, level: newLevel, xpNextLevel: newXpNextLevel });
    }
  };

  const handleCompleteWorkout = () => {
    if (profile) {
      const xpGain = 500;
      let newXp = profile.xp + xpGain;
      let newLevel = profile.level;
      let newXpNextLevel = profile.xpNextLevel;

      while (newXp >= newXpNextLevel) {
        newXp -= newXpNextLevel;
        newLevel += 1;
        newXpNextLevel = Math.round(newXpNextLevel * 1.15);
      }

      saveProfileToStorage({ ...profile, xp: newXp, level: newLevel, xpNextLevel: newXpNextLevel });
    }
    addToast({ type: 'success', title: '💪 Treino Completo!', message: 'Parabéns! Você ganhou 500 XP!', duration: 5000 });
  };

  // Nutrition Event Handlers
  const handleToggleMeal = (mealId: string) => {
    const updated = meals.map((m) => {
      if (m.id === mealId) {
        const nextStatus = m.status === 'Completo' ? 'Pendente' : 'Completo';
        return { ...m, status: nextStatus as 'Completo' | 'Pendente' };
      }
      return m;
    });
    saveMealsToStorage(updated);
  };

  const handleAddMeal = (newMeal: Omit<Meal, 'id'>) => {
    const mealWithId: Meal = {
      ...newMeal,
      id: `custom_${Date.now()}`,
    };
    saveMealsToStorage([...meals, mealWithId]);
  };

  const handleDeleteMeal = (mealId: string) => {
    const filtered = meals.filter((m) => m.id !== mealId);
    saveMealsToStorage(filtered);
  };

  // Community Event Handlers
  const handleLikePost = (postId: string) => {
    const updated = posts.map((p) => {
      if (p.id === postId) {
        const isCurrentlyLiked = p.likedByUser;
        return {
          ...p,
          likedByUser: !isCurrentlyLiked,
          likes: isCurrentlyLiked ? p.likes - 1 : p.likes + 1,
        };
      }
      return p;
    });
    savePostsToStorage(updated);
  };

  const handleAddPost = (newPost: Omit<Post, 'id' | 'likes' | 'commentsCount' | 'comments'>) => {
    const createdPost: Post = {
      ...newPost,
      id: `post_${Date.now()}`,
      likes: 0,
      commentsCount: 0,
      comments: [],
    };
    savePostsToStorage([createdPost, ...posts]);
  };

  const handleAddComment = (postId: string, comment: string) => {
    const updated = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, comment],
        };
      }
      return p;
    });
    savePostsToStorage(updated);
  };

  const handleCompleteOnboarding = (newProfile: UserProfile) => {
    saveProfileToStorage(newProfile);
    saveWorkoutsToStorage(defaultWorkouts);
    saveMealsToStorage(defaultMeals);
    saveWeeklyMenuToStorage(null); 
    savePostsToStorage(defaultPosts);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setProfile(null);
      setIsLoggedIn(false);
      setActiveTab('treino');
      addToast({ type: 'info', title: 'Sessão encerrada', message: 'Você saiu da sua conta. Até a próxima!' });
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0c0f16] via-[#121724] to-[#0a0d14] flex items-center justify-center">
        <div className="animate-spin text-purple-500">
          <RefreshCw size={32} />
        </div>
      </div>
    );
  }

  // If not logged in, show Login
  if (!isLoggedIn) {
    return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  // If no profile found but logged in, present onboarding flow
  if (!profile) {
    return <Onboarding onComplete={handleCompleteOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0f16] via-[#121724] to-[#0a0d14] text-white flex justify-center py-4 px-4 pb-24 select-none">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-[10%] w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[140px] animate-pulse duration-1000" />
        <div className="absolute bottom-20 left-[5%] w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px] animate-pulse duration-1000" />
      </div>

      <div className="w-full max-w-4xl z-10 flex flex-col space-y-6">
        
        {/* TOP COMPACT BRAND BAR */}
        <div className="w-full flex justify-between items-center bg-white/4 border border-white/10 rounded-3xl p-4 shadow-lg backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <Dumbbell size={20} className="animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-display font-extrabold tracking-tight text-white flex items-center gap-1.5">
                FitFlow <span className="text-[10px] bg-purple-500/20 text-purple-300 font-bold px-2 py-0.5 rounded-full border border-purple-500/20">PRO</span>
              </h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Firebase Edition</p>
            </div>
          </div>

          {/* Quick Profile Overview inside layout bar */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white leading-none">{profile.name}</p>
              <span className="text-[10px] text-purple-400 font-mono">Nível {profile.level}</span>
            </div>
            
            <button
              onClick={() => setActiveTab('perfil')}
              className="w-10 h-10 rounded-full overflow-hidden border border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-transform hover:scale-105 cursor-pointer"
            >
              <img
                src={profile.avatar}
                alt="Profile avatar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl transition-all"
              title="Sair da conta"
            >
              Sair
            </button>
          </div>
        </div>

        {/* ACTIVE MODULE CONTAINER WRAPPER WITH TAP ANIMATION */}
        <div className="w-full min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {activeTab === 'treino' && (
                <Treinos
                  workouts={workouts}
                  onToggleExercise={handleToggleExercise}
                  onCompleteWorkout={handleCompleteWorkout}
                  profile={profile}
                  meals={meals}
                />
              )}

              {activeTab === 'alimentacao' && (
                <Alimentacao
                  meals={meals}
                  weeklyMenu={weeklyMenu}
                  onUpdateWeeklyMenu={saveWeeklyMenuToStorage}
                  profile={profile}
                  onToggleMeal={handleToggleMeal}
                  onAddMeal={handleAddMeal}
                  onDeleteMeal={handleDeleteMeal}
                />
              )}

              {activeTab === 'perfil' && (
                <Perfil
                  profile={profile}
                  onUpdateProfile={(updated) => saveProfileToStorage(updated)}
                />
              )}

              {activeTab === 'comunidade' && (
                <Comunidade
                  posts={posts}
                  onLikePost={handleLikePost}
                  onAddPost={handleAddPost}
                  onAddComment={handleAddComment}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <BottomNav
        tabs={NAV_TABS}
        activeTab={activeTab}
        onTabChange={(id) => setActiveTab(id as typeof activeTab)}
      />
    </div>
  );
}
