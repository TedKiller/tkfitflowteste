import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Workout, Exercise, UserProfile, Meal, TrainingLocation } from '../types';
import GlassCard from './ui/GlassCard';
import ProgressBar from './ui/ProgressBar';
import StatusBadge, { intensityToVariant } from './ui/StatusBadge';
import Button from './ui/Button';
import { Play, Check, Flame, Clock, Sparkles, Dumbbell, Zap, CircleX, Bot, Home, AlertCircle, Timer, Volume2, VolumeX } from 'lucide-react';
import { useToast } from './ui/Toast';

// ============================================================
// REST TIMER PRESETS
// ============================================================
const REST_PRESETS = [
  { label: '30s', seconds: 30 },
  { label: '60s', seconds: 60 },
  { label: '90s', seconds: 90 },
  { label: '120s', seconds: 120 },
];

interface TreinosProps {
  workouts: Workout[];
  onToggleExercise: (exerciseId: string) => void;
  onCompleteWorkout: () => void;
  profile: UserProfile;
  meals: Meal[];
}

type TabType = 'academia' | 'casa';

export default function Treinos({ workouts, onToggleExercise, onCompleteWorkout, profile, meals }: TreinosProps) {
  const { addToast } = useToast();
  
  // Tab State with Persistence
  const [activeTab, setActiveTab] = useState<TabType>('academia');
  const [direction, setDirection] = useState(0);
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState(0);

  useEffect(() => {
    const savedTab = localStorage.getItem('antigravity_last_tab') as TabType;
    if (savedTab === 'academia' || savedTab === 'casa') {
      setActiveTab(savedTab);
    }
  }, []);

  const changeTab = (newTab: TabType) => {
    setDirection(newTab === 'academia' ? -1 : 1);
    setActiveTab(newTab);
    setSelectedWorkoutIndex(0);
    localStorage.setItem('antigravity_last_tab', newTab);
  };

  // Filter workouts based on active tab
  const locationFilter = activeTab === 'academia' ? TrainingLocation.Academia : TrainingLocation.Casa;
  const filteredWorkouts = workouts.filter(w => (w.location || TrainingLocation.Academia) === locationFilter);
  const workout = filteredWorkouts.length > 0 ? filteredWorkouts[selectedWorkoutIndex] || filteredWorkouts[0] : undefined;

  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);
  const [isTrainingActive, setIsTrainingActive] = useState(false);
  
  // ============================================================
  // COUNTDOWN REST TIMER (replaces old count-up timer)
  // ============================================================
  const [restTimerTotal, setRestTimerTotal] = useState(60); // default 60s
  const [restTimerRemaining, setRestTimerRemaining] = useState(0);
  const [isRestTimerRunning, setIsRestTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Training session elapsed time (counts up)
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isSessionRunning, setIsSessionRunning] = useState(false);
  
  const [dailyTip, setDailyTip] = useState<string | null>(null);
  const [isFetchingTip, setIsFetchingTip] = useState(false);

  // Create audio element for timer notification
  useEffect(() => {
    // Using Web Audio API for a simple beep sound
    audioRef.current = null; // We'll use the Web Audio API instead
  }, []);

  const playBeepSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Play 3 short beeps
      [0, 0.2, 0.4].forEach(delay => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 880; // A5 note
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;
        oscillator.start(audioContext.currentTime + delay);
        oscillator.stop(audioContext.currentTime + delay + 0.15);
      });
    } catch (e) {
      // Fallback: try vibration
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
    }
  }, [soundEnabled]);

  // Rest Timer countdown
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRestTimerRunning && restTimerRemaining > 0) {
      interval = setInterval(() => {
        setRestTimerRemaining((prev) => {
          if (prev <= 1) {
            setIsRestTimerRunning(false);
            playBeepSound();
            addToast({ 
              type: 'success', 
              title: '⏰ Descanso finalizado!', 
              message: 'Hora de fazer a próxima série. Vamos! 💪',
              duration: 4000 
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRestTimerRunning, restTimerRemaining, playBeepSound, addToast]);

  // Session elapsed timer (counts up)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTrainingActive && isSessionRunning) {
      interval = setInterval(() => {
        setSessionSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTrainingActive, isSessionRunning]);

  const startRestTimer = (seconds?: number) => {
    const duration = seconds || restTimerTotal;
    setRestTimerTotal(duration);
    setRestTimerRemaining(duration);
    setIsRestTimerRunning(true);
  };

  const stopRestTimer = () => {
    setIsRestTimerRunning(false);
    setRestTimerRemaining(0);
  };

  useEffect(() => {
    async function fetchTip() {
      setIsFetchingTip(true);
      try {
        const response = await fetch('/api/dica-do-dia', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile, workouts, meals }),
        });
        if (response.ok) {
          const data = await response.json();
          setDailyTip(data.tip);
        }
      } catch (error) {
        console.error("Failed to fetch daily tip", error);
      } finally {
        setIsFetchingTip(false);
      }
    }
    fetchTip();
  }, [profile, workouts, meals]);

  // Auto-updating progress percentage
  const completedCount = workout?.exercises.filter((ex) => ex.completed).length || 0;
  const totalCount = workout?.exercises.length || 0;
  const currentPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStartTraining = () => {
    if (!workout) return;
    setIsTrainingActive(true);
    setIsSessionRunning(true);
    setSessionSeconds(0);
    // Auto-select first non-completed exercise
    const firstPending = workout.exercises.find((ex) => !ex.completed) || workout.exercises[0];
    setActiveExercise(firstPending);
  };

  const handleToggleActiveExerciseComplete = () => {
    if (activeExercise && workout) {
      onToggleExercise(activeExercise.id);
      
      // Update local state copy of the exercise
      const updatedExercise = { ...activeExercise, completed: !activeExercise.completed };
      setActiveExercise(updatedExercise);

      // Auto-start rest timer when completing an exercise
      if (!activeExercise.completed) {
        startRestTimer(restTimerTotal);
      }

      // Select next pending exercise if available
      setTimeout(() => {
        const remaining = workout.exercises.find((ex) => !ex.completed && ex.id !== activeExercise.id);
        if (remaining) {
          setActiveExercise(remaining);
        } else {
          // All completed
          setIsTrainingActive(false);
          setIsSessionRunning(false);
          stopRestTimer();
          onCompleteWorkout();
        }
      }, 300);
    }
  };

  const handleDifficultyFeedback = (level: 'Fácil' | 'Ideal' | 'Difícil') => {
    if (level === 'Fácil') {
      addToast({ type: 'info', title: '📈 Ajuste Sugerido', message: 'Vamos aumentar a carga ou as repetições na próxima série!' });
    } else if (level === 'Difícil') {
      addToast({ type: 'warning', title: '📉 Ajuste Sugerido', message: 'Considere reduzir um pouco a carga para manter a forma.' });
    } else {
      addToast({ type: 'success', title: '✅ Perfeito!', message: 'Mantenha esse ritmo, está ideal.' });
    }
  };

  // Theming based on active tab
  const themeGlow = activeTab === 'academia' ? 'bg-cyan-500/10' : 'bg-orange-500/10';
  const themeText = activeTab === 'academia' ? 'text-cyan-400' : 'text-orange-400';
  const themeBorder = activeTab === 'academia' ? 'border-cyan-500/30' : 'border-orange-500/30';
  const themeGradient = activeTab === 'academia' ? 'from-cyan-500/20 to-blue-500/20' : 'from-orange-500/20 to-red-500/20';

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

  // Rest timer progress for circular indicator
  const restTimerProgress = restTimerTotal > 0 ? (restTimerRemaining / restTimerTotal) : 0;

  return (
    <div className="space-y-6 overflow-hidden">
      {/* DICA DO DIA (GEMINI AI) */}
      <AnimatePresence>
        {isFetchingTip || dailyTip ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassCard className="flex items-start gap-4 border-purple-500/20 bg-purple-500/5 shadow-[0_0_15px_rgba(168,85,247,0.1)]" padding="md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-purple-500/20 to-fuchsia-500/20 text-purple-400 shrink-0 border border-purple-500/30">
                <Bot size={20} />
              </div>
              <div className="flex-1 relative z-10">
                <h3 className="text-[10px] font-bold text-purple-400 uppercase tracking-widest font-display mb-1.5 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-purple-400" /> Dica do Dia (IA)
                </h3>
                {isFetchingTip ? (
                  <div className="space-y-2 animate-pulse mt-2">
                    <div className="h-3 bg-white/10 rounded-full w-3/4" />
                    <div className="h-3 bg-white/10 rounded-full w-1/2" />
                  </div>
                ) : (
                  <p className="text-sm text-gray-300 leading-relaxed font-medium">
                    {dailyTip}
                  </p>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* --- SEGMENTED CONTROL / MAIN TABS --- */}
      <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 shadow-inner relative z-10">
        <button
          onClick={() => changeTab('academia')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'academia'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)] border border-cyan-500/30'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Dumbbell size={18} />
          Na Academia
        </button>
        <button
          onClick={() => changeTab('casa')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'casa'
              ? 'bg-orange-500/20 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)] border border-orange-500/30'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Home size={18} />
          Em Casa
        </button>
      </div>

      {/* SWIPEABLE CONTENT AREA */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={activeTab}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              if (activeTab === 'academia') changeTab('casa');
            } else if (swipe > swipeConfidenceThreshold) {
              if (activeTab === 'casa') changeTab('academia');
            }
          }}
          className="space-y-6"
        >
          {!workout ? (
            <GlassCard padding="lg" className="text-center py-12">
              <AlertCircle size={48} className="mx-auto text-gray-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Nenhum treino encontrado</h3>
              <p className="text-gray-400">Não há treinos cadastrados para este ambiente no momento.</p>
            </GlassCard>
          ) : (
            <>
              {/* WEEKLY DAY SELECTOR (Only show if multiple workouts exist) */}
              {filteredWorkouts.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                  {filteredWorkouts.map((w, idx) => {
                    const shortName = w.name.split('-')[0].split(' ')[0]; // e.g., "Segunda" from "Segunda-feira (Empurrar)"
                    return (
                      <button
                        key={w.id}
                        onClick={() => setSelectedWorkoutIndex(idx)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold flex-shrink-0 transition-all border ${
                          selectedWorkoutIndex === idx
                            ? `bg-white/10 ${themeText} ${themeBorder} shadow-lg`
                            : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
                        }`}
                      >
                        {shortName}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 1. TREINO DE HOJE CARD */}
              <GlassCard padding="lg" className="relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl ${themeGlow}`} />
                <div className={`absolute bottom-0 left-0 w-32 h-32 rounded-full blur-2xl ${activeTab === 'academia' ? 'bg-purple-500/10' : 'bg-red-500/10'}`} />

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
                  <div>
                    <span className={`text-xs font-display uppercase tracking-widest font-bold ${themeText}`}>Treino de Hoje</span>
                    <h2 className="text-3xl font-display font-extrabold text-white mt-1">{workout.name}</h2>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock size={14} className={themeText} /> {workout.duration} min
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Dumbbell size={14} className={activeTab === 'academia' ? 'text-purple-400' : 'text-red-400'} /> {totalCount} exercícios
                      </span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    icon={<Play size={16} fill="white" />}
                    onClick={handleStartTraining}
                    className={`w-full md:w-auto shadow-lg ${activeTab === 'academia' ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-orange-600 hover:bg-orange-500'}`}
                  >
                    Iniciar Treino
                  </Button>
                </div>

                <div className="mt-6 relative z-10">
                  <ProgressBar
                    percentage={currentPercentage}
                    label={{ left: 'Progresso geral', right: `${currentPercentage}% concluído` }}
                  />
                </div>
              </GlassCard>

              {/* 3. LIST OF EXERCISES FOR THE WORKOUT */}
              <div className="space-y-4">
                <h3 className="text-lg font-display font-bold text-white tracking-tight">Exercícios</h3>
                
                <div className="space-y-3">
                  {workout.exercises.map((ex) => (
                    <GlassCard
                      key={ex.id}
                      variant="hover"
                      padding="sm"
                      onClick={() => onToggleExercise(ex.id)}
                      className="flex items-center justify-between p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 relative flex-shrink-0">
                          <img
                            src={ex.image}
                            alt={ex.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className={`absolute inset-0 ${themeGlow}`} />
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-white">{ex.name}</h4>
                          <p className="text-xs text-gray-400 mt-0.5">{ex.series} séries x {ex.reps} reps</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <StatusBadge variant={intensityToVariant(ex.intensity)}>
                          {ex.intensity}
                        </StatusBadge>

                        {ex.completed ? (
                          <div className={`flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-xl ${activeTab === 'academia' ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/30' : 'text-orange-400 bg-orange-400/10 border border-orange-400/30'}`}>
                            <Check size={14} strokeWidth={3} /> Concluído
                          </div>
                        ) : (
                          <div className={`w-5 h-5 rounded-full border border-white/20 transition-colors ${activeTab === 'academia' ? 'hover:border-cyan-400' : 'hover:border-orange-400'}`} />
                        )}
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ============================================================ */}
      {/* ACTIVE WORKOUT PANEL OVERLAY MODAL */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isTrainingActive && activeExercise && workout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#07090e]/95 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          >
            <div className={`w-full max-w-xl glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden max-h-[90vh] overflow-y-auto ${activeTab === 'academia' ? 'shadow-[0_0_50px_rgba(6,182,212,0.15)]' : 'shadow-[0_0_50px_rgba(249,115,22,0.15)]'}`}>
              <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl ${themeGlow}`} />
              
              {/* Header */}
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-widest font-display ${themeText}`}>Execução Ativa</span>
                  <h3 className="text-xl font-extrabold text-white mt-1">{workout.name}</h3>
                  {/* Session elapsed timer */}
                  <span className="text-[10px] text-gray-500 font-mono mt-1 block">
                    Tempo de treino: {formatTime(sessionSeconds)}
                  </span>
                </div>
                <button
                  onClick={() => { setIsTrainingActive(false); stopRestTimer(); }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <CircleX size={24} />
                </button>
              </div>

              {/* Video Player & Details */}
              <div className="space-y-6 relative z-10">
                {/* Video Execution Area */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 relative bg-black/50 shadow-inner">
                  {activeExercise.videoUrl ? (
                    <video 
                      src={activeExercise.videoUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="w-full h-full object-cover opacity-90"
                    />
                  ) : (
                    <img
                      src={activeExercise.image}
                      alt={activeExercise.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl border border-white/15 text-xs text-white flex items-center gap-1">
                    <Flame size={12} className={themeText} /> {activeExercise.intensity} Intensidade
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-white">{activeExercise.name}</h4>
                  <p className={`text-xl font-extrabold mt-1 text-transparent bg-clip-text bg-gradient-to-r ${themeGradient}`}>
                    {activeExercise.series} séries x {activeExercise.reps} {typeof activeExercise.reps === 'number' ? 'reps' : ''}
                  </p>
                  <p className="text-sm text-gray-400 mt-3 line-clamp-3 leading-relaxed">
                    {activeExercise.description}
                  </p>
                </div>

                {/* Interactive Difficulty / RPE Module */}
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-xs text-gray-400 text-center mb-3 uppercase tracking-widest font-bold">Como foi essa série? (RPE)</p>
                  <div className="flex gap-2">
                    <button onClick={() => handleDifficultyFeedback('Fácil')} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-emerald-500/10 text-xs font-semibold text-gray-300 hover:text-emerald-400 transition-colors border border-transparent hover:border-emerald-500/30">
                      😊 Fácil (RPE 5-6)
                    </button>
                    <button onClick={() => handleDifficultyFeedback('Ideal')} className={`flex-1 py-2.5 rounded-xl bg-gradient-to-t ${themeGradient} text-xs font-bold text-white border ${themeBorder} shadow-lg`}>
                      💪 Ideal (RPE 7-8)
                    </button>
                    <button onClick={() => handleDifficultyFeedback('Difícil')} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-red-500/10 text-xs font-semibold text-gray-300 hover:text-red-400 transition-colors border border-transparent hover:border-red-500/30">
                      🥵 Difícil (RPE 9-10)
                    </button>
                  </div>
                </div>

                {/* ============================================================ */}
                {/* COUNTDOWN REST TIMER MODULE */}
                {/* ============================================================ */}
                <div className="bg-black/20 p-4 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Timer size={16} className={themeText} />
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Timer de Descanso</p>
                    </div>
                    <button
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      title={soundEnabled ? 'Desativar som' : 'Ativar som'}
                    >
                      {soundEnabled ? <Volume2 size={14} className="text-gray-400" /> : <VolumeX size={14} className="text-gray-500" />}
                    </button>
                  </div>

                  {/* Preset buttons */}
                  <div className="flex gap-2">
                    {REST_PRESETS.map((preset) => (
                      <button
                        key={preset.seconds}
                        onClick={() => {
                          setRestTimerTotal(preset.seconds);
                          if (!isRestTimerRunning) {
                            setRestTimerRemaining(preset.seconds);
                          }
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border ${
                          restTimerTotal === preset.seconds
                            ? `${themeText} bg-white/10 ${themeBorder}`
                            : 'text-gray-400 bg-white/5 border-white/5 hover:border-white/10'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Timer display */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="40" cy="40" r="34" className="stroke-white/5 fill-none" strokeWidth="5" />
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            className={isRestTimerRunning 
                              ? (restTimerRemaining <= 5 ? 'stroke-red-400 fill-none' : (activeTab === 'academia' ? 'stroke-cyan-400 fill-none' : 'stroke-orange-400 fill-none'))
                              : 'stroke-white/10 fill-none'
                            }
                            strokeWidth="5"
                            strokeDasharray={213.6}
                            strokeDashoffset={213.6 - (213.6 * restTimerProgress)}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease' }}
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className={`text-lg font-mono font-bold ${
                            isRestTimerRunning && restTimerRemaining <= 5 ? 'text-red-400 animate-pulse' : 'text-white'
                          }`}>
                            {isRestTimerRunning || restTimerRemaining > 0 
                              ? formatTime(restTimerRemaining) 
                              : formatTime(restTimerTotal)}
                          </span>
                          {isRestTimerRunning && (
                            <span className="text-[8px] text-gray-500 uppercase tracking-wider">restando</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-300 font-semibold">
                          {isRestTimerRunning 
                            ? (restTimerRemaining <= 5 ? '🔥 Prepare-se!' : '😤 Descansando...')
                            : 'Pronto para descansar'
                          }
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          {isRestTimerRunning 
                            ? 'Toque para parar' 
                            : 'Auto-inicia ao concluir exercício'
                          }
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {isRestTimerRunning ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={stopRestTimer}
                          className="px-4"
                        >
                          Parar
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => startRestTimer()}
                          className={`px-4 ${activeTab === 'academia' ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-orange-600 hover:bg-orange-500'}`}
                        >
                          Iniciar
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Dynamic Workout Stepper list in popup */}
                <div className="pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center text-xs text-gray-400 mb-3">
                    <span>Progresso do treino</span>
                    <span>{completedCount} de {totalCount} concluídos</span>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                    {workout.exercises.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => setActiveExercise(e)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex-shrink-0 transition-all border ${
                          activeExercise.id === e.id
                            ? `bg-white/10 ${themeText} ${themeBorder} shadow-lg`
                            : e.completed
                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
                        }`}
                      >
                        {e.name}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <Button
                      size="lg"
                      fullWidth
                      icon={<Check size={18} />}
                      onClick={handleToggleActiveExerciseComplete}
                      className={`py-4 shadow-lg ${activeTab === 'academia' ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-orange-600 hover:bg-orange-500'}`}
                    >
                      {activeExercise.completed ? 'Desmarcar Exercício' : 'Marcar como Feito!'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
