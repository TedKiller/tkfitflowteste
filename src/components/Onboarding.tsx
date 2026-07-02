import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gender, TrainingLocation, Goal, ActivityLevel, UserProfile } from '../types';
import { ACTIVITY_LEVEL_DESCRIPTIONS } from '../lib/nutrition';
import { Dumbbell, Home, Trophy, User, ArrowLeft, ArrowRight, Check, Scale, Ruler, Activity } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const TOTAL_STEPS = 7;

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState<Gender>(Gender.Masculino);
  const [location, setLocation] = useState<TrainingLocation>(TrainingLocation.Academia);
  const [goal, setGoal] = useState<Goal>(Goal.GanharMassa);
  const [age, setAge] = useState<number>(28);
  const [name, setName] = useState<string>('');
  const [weight, setWeight] = useState<number>(70);
  const [targetWeight, setTargetWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(ActivityLevel.ModeramenteAtivo);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => Math.max(1, prev - 1));

  const handleFinish = () => {
    onComplete({
      name: name.trim() || 'Usuário',
      gender,
      location,
      goal,
      age,
      weight,
      targetWeight,
      height,
      activityLevel,
      level: 1,
      xp: 0,
      xpNextLevel: 1000,
      avatar: gender === Gender.Masculino 
        ? 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0f16] via-[#141a29] to-[#0a0d14] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full max-w-md glass-panel rounded-3xl p-8 relative overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.1)]"
        >
          {/* Header Progress Indicators */}
          <div className="flex items-center justify-between mb-8">
            {step > 1 ? (
              <button
                onClick={prevStep}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                id={`onboarding-prev-btn-${step}`}
              >
                <ArrowLeft size={18} />
              </button>
            ) : (
              <div className="w-9" />
            )}
            
            <div className="flex gap-2">
              {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i <= step ? 'w-6 bg-gradient-to-r from-purple-500 to-cyan-400' : 'w-2 bg-white/10'
                  }`}
                />
              ))}
            </div>

            <div className="w-9" />
          </div>

          {/* STEP 1: Name Input */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Bem-vindo ao FitFlow
                </h2>
                <p className="text-gray-400 text-sm">
                  Vamos personalizar sua experiência de treino e nutrição. Qual o seu nome?
                </p>
              </div>

              <div className="space-y-4 py-4">
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-purple-400">
                    <User size={20} />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all font-medium"
                    id="onboarding-name-input"
                  />
                </div>
              </div>

              <button
                onClick={nextStep}
                disabled={!name.trim()}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-display"
                id="onboarding-step1-next"
              >
                Começar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2: Gender Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Selecione seu gênero
                </h2>
                <p className="text-gray-400 text-sm">
                  Para estimar suas necessidades calóricas com precisão.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4">
                {/* MALE */}
                <button
                  onClick={() => setGender(Gender.Masculino)}
                  className={`relative flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300 ${
                    gender === Gender.Masculino
                      ? 'bg-purple-500/10 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                  id="gender-masculino-btn"
                >
                  <div className="w-24 h-36 flex items-center justify-center relative mb-4">
                    {/* Glowing Male Glass Avatar SVG */}
                    <svg className="w-full h-full text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]" viewBox="0 0 100 150">
                      <circle cx="50" cy="30" r="18" fill="url(#maleHeadGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                      <path d="M25,65 C25,50 35,48 50,48 C65,48 75,50 75,65 L70,120 C70,125 65,130 55,130 L45,130 C35,130 30,125 30,120 Z" fill="url(#maleBodyGrad)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <defs>
                        <linearGradient id="maleHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#0369a1" stopOpacity="0.4" />
                        </linearGradient>
                        <linearGradient id="maleBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.3" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <span className="text-lg font-medium text-white">Masculino</span>
                </button>

                {/* FEMALE */}
                <button
                  onClick={() => setGender(Gender.Feminino)}
                  className={`relative flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300 ${
                    gender === Gender.Feminino
                      ? 'bg-purple-500/10 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                  id="gender-feminino-btn"
                >
                  <div className="w-24 h-36 flex items-center justify-center relative mb-4">
                    {/* Glowing Female Glass Avatar SVG */}
                    <svg className="w-full h-full text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" viewBox="0 0 100 150">
                      <circle cx="50" cy="30" r="16" fill="url(#femaleHeadGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                      <path d="M28,68 C28,52 38,50 50,50 C62,50 72,52 72,68 L64,115 C62,125 58,130 50,130 C42,130 38,125 36,115 Z" fill="url(#femaleBodyGrad)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <defs>
                        <linearGradient id="femaleHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f472b6" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#be185d" stopOpacity="0.4" />
                        </linearGradient>
                        <linearGradient id="femaleBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#e879f9" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#a21caf" stopOpacity="0.3" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <span className="text-lg font-medium text-white">Feminino</span>
                </button>
              </div>

              <button
                onClick={nextStep}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-step2-next"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 3: Training Location */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Onde você vai treinar?
                </h2>
                <p className="text-gray-400 text-sm">
                  Adaptamos a rotina de exercícios aos equipamentos disponíveis.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 py-4">
                {/* GYM */}
                <button
                  onClick={() => setLocation(TrainingLocation.Academia)}
                  className={`flex items-center gap-6 p-6 rounded-2xl border text-left transition-all duration-300 ${
                    location === TrainingLocation.Academia
                      ? 'bg-purple-500/10 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                  id="loc-gym-btn"
                >
                  <div className={`p-4 rounded-xl ${location === TrainingLocation.Academia ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-400'}`}>
                    <Dumbbell size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Na Academia</h3>
                    <p className="text-xs text-gray-400">Com acesso a pesos livres, aparelhos e polias completos.</p>
                  </div>
                </button>

                {/* HOME */}
                <button
                  onClick={() => setLocation(TrainingLocation.Casa)}
                  className={`flex items-center gap-6 p-6 rounded-2xl border text-left transition-all duration-300 ${
                    location === TrainingLocation.Casa
                      ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                  id="loc-home-btn"
                >
                  <div className={`p-4 rounded-xl ${location === TrainingLocation.Casa ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-gray-400'}`}>
                    <Home size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Em Casa</h3>
                    <p className="text-xs text-gray-400">Utilizando peso corporal, elásticos e acessórios leves.</p>
                  </div>
                </button>
              </div>

              <button
                onClick={nextStep}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-step3-next"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 4: Goal Selection */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Qual seu objetivo?
                </h2>
                <p className="text-gray-400 text-sm">
                  Isso irá recalcular suas metas ideais de nutrientes e macronutrientes.
                </p>
              </div>

              <div className="space-y-3 py-2">
                {Object.values(Goal).map((g) => {
                  const isSelected = goal === g;
                  return (
                    <button
                      key={g}
                      onClick={() => setGoal(g)}
                      className={`w-full flex items-center justify-between p-4 px-6 rounded-2xl border text-left transition-all duration-300 ${
                        isSelected
                          ? 'bg-purple-500/15 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                      id={`goal-option-${g.replace(/\s+/g, '-')}`}
                    >
                      <span className={`font-medium ${isSelected ? 'text-purple-300' : 'text-gray-300'}`}>{g}</span>
                      {isSelected ? (
                        <div className="p-1 rounded-full bg-purple-500/30 text-purple-400 border border-purple-500/50">
                          <Check size={14} />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-white/20" />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={nextStep}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-step4-next"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 5: Weight & Height */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Suas medidas corporais
                </h2>
                <p className="text-gray-400 text-sm">
                  Essenciais para calcular sua Taxa Metabólica Basal e metas nutricionais precisas.
                </p>
              </div>

              <div className="space-y-8 py-4">
                {/* Weight */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      <Scale size={20} />
                    </div>
                    <span className="text-sm font-bold text-white">Peso</span>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-3">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-3xl blur-md" />
                      <div className="absolute w-32 h-32 bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl flex flex-col items-center justify-center shadow-2xl">
                        <span className="text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                          {weight}
                        </span>
                        <span className="text-xs text-gray-400 uppercase tracking-widest mt-1">kg</span>
                      </div>
                    </div>
                    
                    <div className="w-full space-y-1">
                      <div className="flex justify-between text-xs text-gray-500 px-2">
                        <span>40 kg</span>
                        <span>150 kg</span>
                      </div>
                      <input
                        type="range"
                        min="40"
                        max="150"
                        step="0.5"
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500 focus:outline-none"
                        id="onboarding-weight-range"
                      />
                    </div>
                  </div>
                </div>

                {/* Height */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      <Ruler size={20} />
                    </div>
                    <span className="text-sm font-bold text-white">Altura</span>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
                        {height}
                      </span>
                      <span className="text-sm text-gray-400">cm</span>
                    </div>
                    
                    <div className="w-full space-y-1">
                      <div className="flex justify-between text-xs text-gray-500 px-2">
                        <span>140 cm</span>
                        <span>220 cm</span>
                      </div>
                      <input
                        type="range"
                        min="140"
                        max="220"
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
                        id="onboarding-height-range"
                      />
                    </div>
                  </div>
                </div>

                {/* Target Weight */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <Scale size={20} />
                    </div>
                    <span className="text-sm font-bold text-white">Meta de Peso</span>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                        {targetWeight}
                      </span>
                      <span className="text-sm text-gray-400">kg</span>
                    </div>
                    
                    <div className="w-full space-y-1">
                      <div className="flex justify-between text-xs text-gray-500 px-2">
                        <span>40 kg</span>
                        <span>150 kg</span>
                      </div>
                      <input
                        type="range"
                        min="40"
                        max="150"
                        step="0.5"
                        value={targetWeight}
                        onChange={(e) => setTargetWeight(Number(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
                        id="onboarding-target-weight-range"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={nextStep}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-step5-next"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 6: Activity Level */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Nível de atividade
                </h2>
                <p className="text-gray-400 text-sm">
                  Ajuda a calcular suas calorias diárias totais (TDEE).
                </p>
              </div>

              <div className="space-y-3 py-2">
                {Object.values(ActivityLevel).map((level) => {
                  const isSelected = activityLevel === level;
                  return (
                    <button
                      key={level}
                      onClick={() => setActivityLevel(level)}
                      className={`w-full flex items-center gap-4 p-4 px-5 rounded-2xl border text-left transition-all duration-300 ${
                        isSelected
                          ? 'bg-cyan-500/15 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                      id={`activity-option-${level.replace(/\s+/g, '-')}`}
                    >
                      <div className={`p-2 rounded-xl ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-gray-400'}`}>
                        <Activity size={18} />
                      </div>
                      <div className="flex-1">
                        <span className={`text-sm font-medium ${isSelected ? 'text-cyan-300' : 'text-gray-300'}`}>{level}</span>
                        <p className="text-[10px] text-gray-500 mt-0.5">{ACTIVITY_LEVEL_DESCRIPTIONS[level]}</p>
                      </div>
                      {isSelected ? (
                        <div className="p-1 rounded-full bg-cyan-500/30 text-cyan-400 border border-cyan-500/50">
                          <Check size={14} />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-white/20" />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={nextStep}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-step6-next"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 7: Age Selector (was Step 5) */}
          {step === 7 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-2">
                  Qual a sua idade?
                </h2>
                <p className="text-gray-400 text-sm">
                  A idade influencia diretamente a taxa metabólica basal.
                </p>
              </div>

              <div className="flex flex-col items-center justify-center py-12 space-y-8">
                {/* Rotating Glassy Stack Card */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 rounded-3xl blur-md" />
                  
                  {/* Backdrop layered cards */}
                  <div className="absolute w-36 h-36 bg-white/2 border border-white/5 rounded-2xl transform rotate-6 translate-y-2 translate-x-2" />
                  <div className="absolute w-36 h-36 bg-white/3 border border-white/5 rounded-2xl transform -rotate-3 -translate-y-1 -translate-x-1" />
                  
                  {/* Top card */}
                  <div className="absolute w-36 h-36 bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl flex flex-col items-center justify-center shadow-2xl">
                    <span className="text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                      {age}
                    </span>
                    <span className="text-xs text-gray-400 uppercase tracking-widest mt-2">Anos de Idade</span>
                  </div>
                </div>

                <div className="w-full space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 px-2">
                    <span>18 anos</span>
                    <span>100 anos</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="100"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
                    id="onboarding-age-range"
                  />
                  <div className="text-center text-sm font-semibold text-purple-400 mt-2">
                    Idade: {age}
                  </div>
                </div>
              </div>

              <button
                onClick={handleFinish}
                className="w-full btn-liquid text-white py-4 rounded-2xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-2 font-display"
                id="onboarding-finish-btn"
              >
                Finalizar Cadastro <Check size={18} />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
