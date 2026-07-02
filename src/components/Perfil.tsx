import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Goal } from '../types';
import { getNutritionPlan, suggestWorkoutPlan, estimateTime } from '../lib/nutrition';
import GlassCard from './ui/GlassCard';
import SectionHeader from './ui/SectionHeader';
import ProgressBar from './ui/ProgressBar';
import Button from './ui/Button';
import Input from './ui/Input';
import { useToast } from './ui/Toast';
import { Settings, Trophy, Users, Sparkles, Dumbbell, Award, Calendar, ChevronRight, Scale, Ruler, TrendingUp, Camera } from 'lucide-react';

interface PerfilProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
}

export default function Perfil({ profile, onUpdateProfile }: PerfilProps) {
  const { addToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedAge, setEditedAge] = useState(profile.age);
  const [editedWeight, setEditedWeight] = useState(profile.weight);
  const [editedHeight, setEditedHeight] = useState(profile.height);
  const [editedTargetWeight, setEditedTargetWeight] = useState(profile.targetWeight || profile.weight);
  const [editedGoal, setEditedGoal] = useState(profile.goal);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showFriends, setShowFriends] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Weight from profile, with local history tracking
  const [weightHistory, setWeightHistory] = useState([85.5, 83.2, 79.8, 75.4, profile.weight]);

  // Nutrition plan from profile
  const nutritionPlan = useMemo(() => getNutritionPlan(profile), [profile]);

  const handleSaveProfile = () => {
    onUpdateProfile({
      ...profile,
      name: editedName,
      age: editedAge,
      weight: editedWeight,
      height: editedHeight,
      targetWeight: editedTargetWeight,
      goal: editedGoal,
    });
    setIsEditing(false);
    addToast({ type: 'success', title: 'Perfil atualizado!', message: 'Suas informações e metas nutricionais foram recalculadas.' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onUpdateProfile({ ...profile, avatar: imageUrl });
      addToast({ type: 'success', title: 'Foto atualizada!', message: 'Sua foto de perfil foi alterada.' });
    }
  };

  const handleAddWeight = (newW: number) => {
    const clampedWeight = Math.max(30, Math.min(200, Number(newW.toFixed(1))));
    onUpdateProfile({ ...profile, weight: clampedWeight });
    setEditedWeight(clampedWeight);
    setWeightHistory((prev) => {
      const next = [...prev.slice(1), clampedWeight];
      return next;
    });
  };

  const friendsList = [
    { name: 'Sarah_Yoga', level: 38, status: 'Treinando agora', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
    { name: 'Alex_Fit', level: 50, status: 'Online', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Coach_Mike', level: 99, status: 'Offline', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80' },
  ];

  const achievementsList = [
    { title: 'Iniciante Dedicado', desc: 'Completou o primeiro treino da semana', icon: <Calendar className="text-purple-400" />, unlocked: true },
    { title: 'Monstro do Peito', desc: 'Completou 50 séries de Supino', icon: <Dumbbell className="text-cyan-400" />, unlocked: true },
    { title: 'Nutrição Impecável', desc: 'Atingiu a meta de calorias 7 dias seguidos', icon: <Award className="text-pink-400" />, unlocked: true },
    { title: 'Superação Extrema', desc: 'Subiu para o Nível 42!', icon: <Trophy className="text-amber-400" />, unlocked: true },
  ];

  // XP progress percentage
  const xpPercentage = profile.xpNextLevel > 0
    ? Math.round((profile.xp / profile.xpNextLevel) * 100)
    : 0;

  const workoutPlan = suggestWorkoutPlan(profile.goal);
  const timeEst = estimateTime(profile.weight, profile.targetWeight || profile.weight, profile.goal);

  return (
    <div className="space-y-6">
      {/* 1. COMPACT GLASS HEADER WITH SETTINGS ICON */}
      <SectionHeader
        title="Perfil do Usuário"
        action={
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 text-purple-400 hover:text-purple-300 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
            id="profile-settings-btn"
          >
            <Settings size={18} />
          </button>
        }
      />

      {/* EDITING DIALOG IN PLACE */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass-panel rounded-2xl p-5 space-y-4 overflow-hidden border border-purple-500/30"
          >
            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest">Editar Perfil</h4>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Nome Completo"
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
              />
              <Input
                label="Idade"
                type="number"
                value={editedAge}
                onChange={(e) => setEditedAge(Number(e.target.value))}
              />
              <Input
                label="Peso (kg)"
                type="number"
                value={editedWeight}
                onChange={(e) => setEditedWeight(Number(e.target.value))}
              />
              <Input
                label="Altura (cm)"
                type="number"
                value={editedHeight}
                onChange={(e) => setEditedHeight(Number(e.target.value))}
              />
              <Input
                label="Peso Meta (kg)"
                type="number"
                value={editedTargetWeight}
                onChange={(e) => setEditedTargetWeight(Number(e.target.value))}
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Objetivo</label>
                <select 
                  className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                  value={editedGoal}
                  onChange={(e) => setEditedGoal(e.target.value as Goal)}
                >
                  {Object.values(Goal).map(g => (
                    <option key={g} value={g} className="bg-[#121724]">{g}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" size="md" onClick={() => setIsEditing(false)}>
                Cancelar
              </Button>
              <Button variant="primary" size="md" onClick={handleSaveProfile} className="bg-purple-600 hover:bg-purple-500">
                Salvar Alterações
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. GLOWING CENTRAL AVATAR WITH NAME & LEVEL */}
      <div className="flex flex-col items-center justify-center py-6 relative">
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Double neon glowing rings surrounding the avatar */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 opacity-20 blur-md" />
          <div className="absolute -inset-1.5 rounded-full border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.4)] animate-pulse" />
          <div className="absolute -inset-3.5 rounded-full border border-cyan-400/20 shadow-[0_0_30px_rgba(6,182,212,0.2)]" />

          <div 
            className="w-28 h-28 rounded-full overflow-hidden border-2 border-white/25 z-10 relative group cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover transition-opacity group-hover:opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={28} className="text-white drop-shadow-md" />
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div className="text-center mt-6">
          <h3 className="text-2xl font-display font-black text-white tracking-tight flex items-center justify-center gap-2">
            {profile.name} <Sparkles size={16} className="text-amber-400 animate-bounce" />
          </h3>
          <span className="text-sm font-medium text-purple-300">Nível {profile.level}</span>
        </div>

        {/* Level XP Progress Bar */}
        <div className="w-48 max-w-xs mt-3">
          <ProgressBar
            percentage={xpPercentage}
            size="sm"
            gradient="bg-gradient-to-r from-purple-500 to-cyan-400"
          />
        </div>
        <span className="text-[10px] text-gray-500 font-mono mt-1.5">{profile.xp.toLocaleString()} / {profile.xpNextLevel.toLocaleString()} XP</span>
      </div>

      {/* 3. BENTO GRID STATISTICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* BENTO CARD 1: Peso Atual with Line Chart */}
        <GlassCard padding="md" className="flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-purple-300 font-display">Projeção de Meta</span>
              <div className="flex items-center gap-1 bg-purple-500/10 rounded-lg px-2 py-1 border border-purple-500/20">
                <span className="text-[10px] text-purple-400 font-semibold mr-1">Meta:</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    const newT = Number(((profile.targetWeight || profile.weight) - 0.5).toFixed(1));
                    const clamped = Math.max(30, Math.min(200, newT));
                    onUpdateProfile({ ...profile, targetWeight: clamped });
                    setEditedTargetWeight(clamped);
                  }}
                  className="w-5 h-5 rounded-full bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 flex items-center justify-center text-[12px] font-bold transition-colors"
                >
                  -
                </motion.button>
                <span className="text-[10px] text-purple-400 font-bold w-7 text-center">{profile.targetWeight || profile.weight}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    const newT = Number(((profile.targetWeight || profile.weight) + 0.5).toFixed(1));
                    const clamped = Math.max(30, Math.min(200, newT));
                    onUpdateProfile({ ...profile, targetWeight: clamped });
                    setEditedTargetWeight(clamped);
                  }}
                  className="w-5 h-5 rounded-full bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 flex items-center justify-center text-[12px] font-bold transition-colors"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* Editable weight slider/input for dynamic interaction */}
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-display font-extrabold text-white">{profile.weight}</span>
              <span className="text-xs text-gray-400">kg (Atual)</span>

              <div className="ml-auto flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAddWeight(Number((profile.weight - 0.5).toFixed(1)))}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 flex items-center justify-center text-lg font-bold transition-colors shadow-sm"
                  id="weight-minus-btn"
                  aria-label="Diminuir peso em 0.5kg"
                >
                  -
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAddWeight(Number((profile.weight + 0.5).toFixed(1)))}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 flex items-center justify-center text-lg font-bold transition-colors shadow-sm"
                  id="weight-plus-btn"
                  aria-label="Aumentar peso em 0.5kg"
                >
                  +
                </motion.button>
              </div>
            </div>
          </div>

          {/* Smooth custom Line Chart drawing (Dynamic Projection) */}
          <div className="w-full h-24 mt-2 relative">
            {(() => {
              const targetW = profile.targetWeight || profile.weight;
              const currentW = profile.weight;
              const wDiff = targetW - currentW;
              
              const projPoints = [
                currentW,
                currentW + wDiff * 0.25,
                currentW + wDiff * 0.50,
                currentW + wDiff * 0.75,
                targetW,
              ];

              const minW = Math.min(...projPoints) - 2;
              const maxW = Math.max(...projPoints) + 2;
              const range = maxW - minW || 1; // prevent div by zero
              const getY = (w: number) => 100 - ((w - minW) / range) * 100;

              const p0 = getY(projPoints[0]);
              const p1 = getY(projPoints[1]);
              const p2 = getY(projPoints[2]);
              const p3 = getY(projPoints[3]);
              const p4 = getY(projPoints[4]);

              const weeks = timeEst.weeks;
              const labels = [
                'Hoje',
                weeks > 0 ? `${Math.round(weeks * 0.25)}s` : '',
                weeks > 0 ? `${Math.round(weeks * 0.50)}s` : '',
                weeks > 0 ? `${Math.round(weeks * 0.75)}s` : '',
                weeks > 0 ? `${weeks}s` : 'Meta'
              ];

              return (
                <>
                  <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d946ef" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="50" x2="200" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="80" x2="200" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                    {/* Area under the curve */}
                    <path
                      d={`M 0,100 L 0,${p0} C 50,${p1} 100,${p2} 150,${p3} L 200,${p4} L 200,100 Z`}
                      fill="url(#chartGrad)"
                    />

                    {/* Smooth glow curve line */}
                    <path
                      d={`M 0,${p0} C 50,${p1} 100,${p2} 150,${p3} L 200,${p4}`}
                      fill="none"
                      stroke="#d946ef"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 5px rgba(217, 70, 239, 0.5))' }}
                    />

                    {/* Data Node Points */}
                    <circle cx="0" cy={p0} r="3" fill="#ffffff" />
                    <circle cx="150" cy={p3} r="3.5" fill="#a855f7" />
                    <circle cx="200" cy={p4} r="4" fill="#d946ef" />
                  </svg>

                  {/* Dynamic overlay labels */}
                  <div 
                    className="absolute bg-purple-500 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-md font-bold transform -translate-x-1/2 -translate-y-[130%]"
                    style={{ top: `${p3}%`, left: '75%' }}
                  >
                    {projPoints[3].toFixed(1)}
                  </div>
                  <div 
                    className="absolute bg-cyan-500 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-md font-bold transform -translate-x-full -translate-y-[130%]"
                    style={{ top: `${p4}%`, left: '100%' }}
                  >
                    {projPoints[4].toFixed(1)}
                  </div>

                  <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-mono px-1">
                    {labels.map((l, i) => <span key={i}>{l}</span>)}
                  </div>
                </>
              );
            })()}
          </div>
        </GlassCard>

        {/* BENTO CARD 2: Total de Treinos with Bar Chart */}
        <GlassCard padding="md" className="flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-cyan-300 font-display">Frequência Semanal</span>
              <span className="text-[10px] px-2 py-1 bg-cyan-400/10 text-cyan-400 font-semibold rounded-lg">
                Foco Ativo
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-display font-extrabold text-white">4</span>
              <span className="text-xs text-gray-400">Dias Treinados</span>
            </div>
          </div>

          {/* Bar Chart Drawing */}
          <div className="flex justify-between items-end gap-2 h-24 w-full px-2">
            {[
              { day: 'Seg', val: 50 },
              { day: 'Ter', val: 65 },
              { day: 'Qua', val: 78 },
              { day: 'Qui', val: 55 },
              { day: 'Sex', val: 95, main: true },
              { day: 'Sáb', val: 70 },
              { day: 'Dom', val: 80 }
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 group">
                <div className="w-full bg-white/5 rounded-t-lg h-16 relative flex items-end overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.val}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    className={`w-full rounded-t-md ${bar.main
                      ? 'bg-gradient-to-t from-purple-600 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                      : 'bg-gradient-to-t from-purple-900/40 to-purple-500/30'
                      }`}
                  />

                  {bar.main && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-1 bg-purple-600 text-white text-[8px] font-mono px-1 rounded-sm shadow-md font-bold mb-1 whitespace-nowrap z-20">
                      1.569
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-gray-500 font-mono font-medium">{bar.day}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* NOVO: PLANEJAMENTO AUTOMATIZADO */}
      <div className="w-full">
        <button
          onClick={() => {
            setShowPlan(!showPlan);
            setShowAchievements(false);
            setShowFriends(false);
          }}
          className={`relative w-full p-5 rounded-3xl border text-left transition-all duration-300 ${showPlan
            ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
            : 'bg-white/4 border-white/8 hover:border-white/15'
            }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-gradient-to-tr from-purple-500 to-cyan-500 text-white shadow-lg">
                <TrendingUp size={18} />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">Planejamento Automatizado</h4>
                <p className="text-[10px] text-gray-400">Ver sugestão de treino e dieta para sua meta</p>
              </div>
            </div>
            <ChevronRight size={16} className={`text-gray-500 transition-transform ${showPlan ? 'rotate-90' : ''}`} />
          </div>
        </button>

        <AnimatePresence>
          {showPlan && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <GlassCard padding="lg" className="space-y-6 border-purple-500/30">
                {/* 1. Nutrição */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Scale size={14} /> Ajuste Nutricional
                  </h5>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-sm text-gray-300 mb-3">Para o seu objetivo de <strong>{profile.goal}</strong>, sua meta diária recomendada é:</p>
                    <div className="flex items-end gap-2 mb-3">
                      <span className="text-3xl font-display font-black text-white">{nutritionPlan.calorieTarget}</span>
                      <span className="text-sm font-medium text-purple-300 pb-1">kcal / dia</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white/5 p-2 rounded-xl text-center">
                        <p className="text-[10px] text-gray-500 mb-1">Proteína</p>
                        <p className="text-xs font-bold text-white">{nutritionPlan.macros.protein}g</p>
                      </div>
                      <div className="bg-white/5 p-2 rounded-xl text-center">
                        <p className="text-[10px] text-gray-500 mb-1">Carb</p>
                        <p className="text-xs font-bold text-white">{nutritionPlan.macros.carbs}g</p>
                      </div>
                      <div className="bg-white/5 p-2 rounded-xl text-center">
                        <p className="text-[10px] text-gray-500 mb-1">Gordura</p>
                        <p className="text-xs font-bold text-white">{nutritionPlan.macros.fat}g</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Treino Recomendado */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Dumbbell size={14} /> Plano de Treinos
                  </h5>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                    <div>
                      <span className="text-[10px] text-gray-400">Foco Principal</span>
                      <p className="text-sm font-bold text-white">{workoutPlan.focus}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400">Frequência Sugerida</span>
                      <p className="text-sm font-bold text-white">{workoutPlan.frequency}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400">Tipo de Treinamento</span>
                      <p className="text-sm font-bold text-white">{workoutPlan.type}</p>
                    </div>
                  </div>
                </div>

                {/* 3. Estimativa de Tempo */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar size={14} /> Estimativa de Tempo
                  </h5>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start gap-3">
                    <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      {timeEst.weeks > 0 ? (
                        <>
                          <p className="text-sm text-gray-300 leading-relaxed mb-2">
                            {timeEst.text}
                          </p>
                          <div className="inline-flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                            <span className="text-xs text-gray-400">Projeção:</span>
                            <span className="text-xs font-bold text-amber-400">{timeEst.weeks} Semanas</span>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {timeEst.text}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. ACTIONS: CONQUISTAS & AMIGOS */}
      <div className="grid grid-cols-2 gap-4">
        {/* Conquistas Button */}
        <button
          onClick={() => {
            setShowAchievements(!showAchievements);
            setShowFriends(false);
            setShowPlan(false);
          }}
          className={`relative p-5 rounded-3xl border text-left transition-all duration-300 ${showAchievements
            ? 'bg-purple-500/15 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
            : 'bg-white/4 border-white/8 hover:border-white/15'
            }`}
          id="toggle-achievements-btn"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300">
              <Trophy size={18} />
            </span>
            <ChevronRight size={16} className={`text-gray-500 transition-transform ${showAchievements ? 'rotate-90' : ''}`} />
          </div>
          <h4 className="text-sm font-bold text-white mt-4">Conquistas</h4>
          <p className="text-[10px] text-gray-400 mt-1">4 troféus desbloqueados</p>
        </button>

        {/* Amigos Button */}
        <button
          onClick={() => {
            setShowFriends(!showFriends);
            setShowAchievements(false);
            setShowPlan(false);
          }}
          className={`relative p-5 rounded-3xl border text-left transition-all duration-300 ${showFriends
            ? 'bg-cyan-500/15 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
            : 'bg-white/4 border-white/8 hover:border-white/15'
            }`}
          id="toggle-friends-btn"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300">
              <Users size={18} />
            </span>
            <ChevronRight size={16} className={`text-gray-500 transition-transform ${showFriends ? 'rotate-90' : ''}`} />
          </div>
          <h4 className="text-sm font-bold text-white mt-4">Amigos</h4>
          <p className="text-[10px] text-gray-400 mt-1">3 contatos ativos</p>
        </button>
      </div>

      {/* EXPANDABLE CONQUISTAS SHEET */}
      <AnimatePresence>
        {showAchievements && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <GlassCard padding="md" className="space-y-3 border-purple-500/30">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Trophy size={14} /> Troféus e Conquistas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievementsList.map((ach) => (
                  <div key={ach.title} className="flex items-start gap-3 p-3 bg-white/3 rounded-2xl border border-white/5">
                    <div className="p-2 bg-white/5 rounded-xl flex-shrink-0">
                      {ach.icon}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">{ach.title}</h5>
                      <p className="text-[10px] text-gray-400 mt-0.5">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPANDABLE AMIGOS SHEET */}
      <AnimatePresence>
        {showFriends && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <GlassCard padding="md" className="space-y-3 border-cyan-500/30">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Users size={14} /> Lista de Amigos
              </h4>
              <div className="space-y-2">
                {friendsList.map((f) => (
                  <div key={f.name} className="flex items-center justify-between p-3 bg-white/3 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <img
                        src={f.avatar}
                        alt={f.name}
                        className="w-10 h-10 rounded-full border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h5 className="text-xs font-bold text-white">{f.name}</h5>
                        <span className="text-[10px] text-purple-300">Nível {f.level}</span>
                      </div>
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${f.status === 'Treinando agora' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 animate-pulse' :
                      f.status === 'Online' ? 'bg-emerald-500/10 text-emerald-400' :
                        'bg-white/5 text-gray-500'
                      }`}>
                      {f.status}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
