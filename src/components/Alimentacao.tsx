import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Meal, UserProfile, WeeklyMenu } from '../types';
import { getNutritionPlan, calculateConsumedMacros } from '../lib/nutrition';
import CardapioSemanal from './CardapioSemanal';
import GlassCard from './ui/GlassCard';
import ProgressBar from './ui/ProgressBar';
import Button from './ui/Button';
import Input from './ui/Input';
import { useToast } from './ui/Toast';
import { Plus, Clock, Flame, Apple, Trash2, Camera, Loader2, Sparkles, TrendingUp, Beef, Wheat, Droplets } from 'lucide-react';
import { foodDatabase } from '../data/foodDatabase';

interface AlimentacaoProps {
  meals: Meal[];
  weeklyMenu: WeeklyMenu | null;
  onUpdateWeeklyMenu: (menu: WeeklyMenu) => void;
  profile: UserProfile;
  onToggleMeal: (mealId: string) => void;
  onAddMeal: (meal: Omit<Meal, 'id'>) => void;
  onDeleteMeal: (mealId: string) => void;
}

export default function Alimentacao({ meals, weeklyMenu, onUpdateWeeklyMenu, profile, onToggleMeal, onAddMeal, onDeleteMeal }: AlimentacaoProps) {
  const { addToast } = useToast();
  const [activeSubTab, setActiveSubTab] = useState<'semanal' | 'flexivel'>('semanal');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMealName, setNewMealName] = useState('');
  const [newMealCalories, setNewMealCalories] = useState('');
  const [newMealTime, setNewMealTime] = useState('16:00');
  const [newMealImage, setNewMealImage] = useState('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&auto=format&fit=crop&q=80');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedSuccess, setAnalyzedSuccess] = useState(false);
  const [analyzedMacros, setAnalyzedMacros] = useState<{ protein: number; carbs: number; fat: number } | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Dynamic nutrition plan calculated from user profile
  const nutritionPlan = useMemo(() => getNutritionPlan(profile), [profile]);
  const TARGET_KCALS = nutritionPlan.calorieTarget;
  const targetMacros = nutritionPlan.macros;

  // Calculate consumed based on 'Completo' meals from flexible AND weeklyMenu
  const consumed = useMemo(() => {
    let kcals = 0;
    let macros = { protein: 0, carbs: 0, fat: 0, fiber: 0 };
    
    // Flexible meals
    const flexConsumed = calculateConsumedMacros(meals || []);
    kcals += flexConsumed.calories;
    macros.protein += flexConsumed.macros.protein;
    macros.carbs += flexConsumed.macros.carbs;
    macros.fat += flexConsumed.macros.fat;
    
    // Weekly Menu meals (only for current day if we assume daily reset, 
    // but right now progress bar is daily. Let's just calculate today's consumed from weeklyMenu)
    if (weeklyMenu && weeklyMenu.days) {
      const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
      const days = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
      const todayMenu = weeklyMenu.days[days[todayIndex]];
      if (todayMenu && todayMenu.meals) {
        todayMenu.meals.filter(m => m.consumed).forEach(m => {
          kcals += m.macros.kcal;
          macros.protein += m.macros.protein;
          macros.carbs += m.macros.carbs;
          macros.fat += m.macros.fat;
        });
      }
    }

    return { calories: kcals, macros };
  }, [meals, weeklyMenu]);
  
  const consumedKcals = consumed.calories;
  const consumedMacros = consumed.macros;

  const remainingKcals = Math.max(0, TARGET_KCALS - consumedKcals);
  const percentage = Math.min(100, Math.round((consumedKcals / TARGET_KCALS) * 100));

  // Macro percentages for progress bars
  const proteinPct = targetMacros.protein > 0 ? Math.min(100, Math.round((consumedMacros.protein / targetMacros.protein) * 100)) : 0;
  const carbsPct = targetMacros.carbs > 0 ? Math.min(100, Math.round((consumedMacros.carbs / targetMacros.carbs) * 100)) : 0;
  const fatPct = targetMacros.fat > 0 ? Math.min(100, Math.round((consumedMacros.fat / targetMacros.fat) * 100)) : 0;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName.trim() || !newMealCalories) return;

    // Default healthy meal images depending on meal name
    let imageUrl = newMealImage;
    if (newMealName.toLowerCase().includes('café') || newMealName.toLowerCase().includes('cafe')) {
      imageUrl = 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500&auto=format&fit=crop&q=80'; // berries bowl
    } else if (newMealName.toLowerCase().includes('almoço') || newMealName.toLowerCase().includes('carne') || newMealName.toLowerCase().includes('salmão')) {
      imageUrl = 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&auto=format&fit=crop&q=80'; // salmon
    } else if (newMealName.toLowerCase().includes('ovo') || newMealName.toLowerCase().includes('lanche')) {
      imageUrl = 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80'; // avocado toast eggs
    }

    onAddMeal({
      name: newMealName,
      calories: Number(newMealCalories),
      macros: analyzedMacros ? { ...analyzedMacros, fiber: 0 } : undefined,
      time: newMealTime,
      image: imageUrl,
      status: 'Completo',
    });

    addToast({ type: 'success', title: '🍽️ Refeição registrada!', message: `${newMealName} — ${newMealCalories} kcal` });

    // Reset Form
    setNewMealName('');
    setNewMealCalories('');
    setAnalyzedSuccess(false);
    setAnalyzedMacros(null);
    setShowAddForm(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewMealImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeMeal = async () => {
    if (!newMealName && newMealImage.includes('unsplash.com')) {
      addToast({ type: 'warning', title: 'Atenção', message: 'Digite o nome do alimento ou envie uma foto real do seu prato.' });
      return;
    }

    setIsAnalyzing(true);
    setAnalyzedSuccess(false);

    try {
      // Simula o tempo de análise da IA / Busca no BD
      await new Promise(resolve => setTimeout(resolve, 800));

      let matchedFood = null;

      if (newMealName) {
        const searchTerm = newMealName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");
        
        matchedFood = foodDatabase.find(food => {
            const foodName = food.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");
            return foodName.includes(searchTerm) || searchTerm.includes(foodName);
        });
      }

      if (!matchedFood) {
        throw new Error('Alimento não encontrado na base de dados.');
      }
      
      setNewMealName(matchedFood.name);
      setNewMealCalories(matchedFood.calories.toString());
      
      setAnalyzedMacros({
        protein: matchedFood.protein,
        carbs: matchedFood.carbs,
        fat: matchedFood.fat,
      });
      
      setAnalyzedSuccess(true);
      addToast({ type: 'success', title: '✨ Análise concluída!', message: `${matchedFood.name}: ${matchedFood.calories} kcal (100g)` });
    } catch (error: any) {
      console.error(error);
      addToast({ type: 'error', title: 'Não encontrado', message: error.message || 'Não foi possível analisar a refeição. Tente outro nome.' });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const foodImagePresets = [
    { name: 'Omelete/Ovos', url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80' },
    { name: 'Frutas Secas', url: 'https://images.unsplash.com/photo-1596368708356-6e1e1025ee72?w=500&auto=format&fit=crop&q=80' },
    { name: 'Iogurte Natural', url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop&q=80' },
    { name: 'Salada de Frango', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80' }
  ];

  return (
    <div className="space-y-6">
      {/* 1. DYNAMIC CIRCULAR CALORIE RING PROGRESS */}
      <GlassCard glow="cyan" padding="lg" className="flex flex-col items-center">
        {/* Abstract floating glow blobs */}
        <div className="absolute top-0 left-0 w-36 h-36 bg-purple-500/5 rounded-full blur-2xl" />
        <div className="absolute bottom-0 right-0 w-36 h-36 bg-cyan-500/5 rounded-full blur-2xl" />

        {/* Header inside ring section */}
        <div className="w-full flex justify-between items-center mb-6">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-display">Resumo Nutricional</span>
          <span className="text-xs text-gray-400 font-semibold flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
            <Apple size={14} className="text-emerald-400" /> Meta Personalizada
          </span>
        </div>

        {/* Breathtaking double circle gradient ring container */}
        <div className="relative w-56 h-56 flex items-center justify-center">
          {/* Neon inner circular aura */}
          <div className="absolute w-44 h-44 rounded-full bg-cyan-500/3 blur-xl pointer-events-none" />

          {/* Calorie SVG ring visual */}
          <svg className="w-full h-full transform -rotate-90">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan */}
                <stop offset="60%" stopColor="#8b5cf6" /> {/* Purple */}
                <stop offset="100%" stopColor="#ec4899" /> {/* Pink */}
              </linearGradient>
            </defs>
            {/* Background track circle */}
            <circle
              cx="112"
              cy="112"
              r="90"
              className="stroke-white/5 fill-none"
              strokeWidth="11"
            />
            {/* Active animated progress circle */}
            <motion.circle
              cx="112"
              cy="112"
              r="90"
              className="fill-none"
              stroke="url(#ringGrad)"
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray={565}
              initial={{ strokeDashoffset: 565 }}
              animate={{ strokeDashoffset: 565 - (565 * percentage) / 100 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.4))' }}
            />
          </svg>

          {/* Central Statistics label */}
          <div className="absolute text-center flex flex-col items-center">
            <span className="text-3xl font-display font-extrabold text-white tracking-tight">
              {consumedKcals.toLocaleString()} <span className="text-sm font-normal text-gray-400">/ {TARGET_KCALS} kcal</span>
            </span>
            
            {/* Tiny progress status line indicator */}
            <div className="mt-3 mb-2 w-24">
              <ProgressBar percentage={percentage} size="sm" />
            </div>

            <span className="text-xs text-gray-400">
              {remainingKcals > 0 ? `${remainingKcals.toLocaleString()} kcal restantes` : 'Meta atingida! 🎉'}
            </span>
          </div>
        </div>

        {/* TMB/TDEE Info Badge */}
        <div className="w-full flex justify-center mt-4">
          <div className="flex items-center gap-2 bg-white/3 rounded-full px-4 py-2 border border-white/5">
            <TrendingUp size={14} className="text-purple-400" />
            <span className="text-[10px] text-gray-400">
              TMB: {Math.round(nutritionPlan.tmb)} kcal • TDEE: {nutritionPlan.tdee} kcal
            </span>
          </div>
        </div>

        {/* Dynamic Macros with progress bars */}
        <div className="w-full grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-white/5 text-center">
          <div className="bg-white/3 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-center gap-1">
              <Beef size={12} className="text-cyan-400" />
              <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">Proteínas</span>
            </div>
            <p className="text-sm font-bold text-white">{consumedMacros.protein}g <span className="text-[9px] font-normal text-gray-500">/ {targetMacros.protein}g</span></p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${proteinPct}%` }}
                transition={{ duration: 0.6 }}
                className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
              />
            </div>
          </div>
          <div className="bg-white/3 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-center gap-1">
              <Wheat size={12} className="text-purple-400" />
              <span className="text-[10px] uppercase tracking-widest text-purple-400 font-bold">Carboidratos</span>
            </div>
            <p className="text-sm font-bold text-white">{consumedMacros.carbs}g <span className="text-[9px] font-normal text-gray-500">/ {targetMacros.carbs}g</span></p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${carbsPct}%` }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-400 rounded-full"
              />
            </div>
          </div>
          <div className="bg-white/3 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-center gap-1">
              <Droplets size={12} className="text-pink-400" />
              <span className="text-[10px] uppercase tracking-widest text-pink-400 font-bold">Gorduras</span>
            </div>
            <p className="text-sm font-bold text-white">{consumedMacros.fat}g <span className="text-[9px] font-normal text-gray-500">/ {targetMacros.fat}g</span></p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${fatPct}%` }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* TABS FOR NUTRITION MODES */}
      <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => setActiveSubTab('semanal')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'semanal'
              ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Cardápio Fixo
        </button>
        <button
          onClick={() => setActiveSubTab('flexivel')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'flexivel'
              ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Diário Flexível
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'semanal' && (
          <motion.div
            key="semanal"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <CardapioSemanal 
              profile={profile}
              weeklyMenu={weeklyMenu}
              onUpdateMenu={onUpdateWeeklyMenu}
            />
          </motion.div>
        )}

        {activeSubTab === 'flexivel' && (
          <motion.div
            key="flexivel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
          <h3 className="text-lg font-display font-bold text-white tracking-tight">Refeições de Hoje</h3>
          <Button
            variant="secondary"
            size="sm"
            icon={<Plus size={14} />}
            onClick={() => setShowAddForm(!showAddForm)}
            className="text-cyan-400 bg-cyan-400/10 border-cyan-400/20 hover:bg-cyan-400/20"
            id="add-meal-toggle-btn"
          >
            Registrar
          </Button>
        </div>

        {/* ADD CUSTOM MEAL DIALOG */}
        <AnimatePresence>
          {showAddForm && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleFormSubmit}
              className="glass-panel rounded-2xl p-5 space-y-4 overflow-hidden border border-purple-500/20"
              id="add-meal-form"
            >
              <div className="space-y-4">
                <Input
                  label="Nome do Alimento (Opcional se enviar foto)"
                  type="text"
                  value={newMealName}
                  onChange={(e) => {
                    setNewMealName(e.target.value);
                    setAnalyzedSuccess(false);
                  }}
                  placeholder="Ex: Tapioca com Ovos"
                />

                <div className="flex flex-col sm:flex-row gap-3 items-end">
                  <div className="w-full">
                    <Input
                      label="Horário"
                      type="time"
                      value={newMealTime}
                      onChange={(e) => setNewMealTime(e.target.value)}
                    />
                  </div>
                  
                  <div className="w-full">
                    <Input
                      label="Calorias (kcal)"
                      type="number"
                      required
                      value={newMealCalories}
                      onChange={(e) => setNewMealCalories(e.target.value)}
                      placeholder="Analisado pela IA"
                      className={analyzedSuccess ? 'border-cyan-500/50 bg-cyan-500/5 text-cyan-100' : ''}
                    />
                  </div>
                </div>

                {/* Analyzed Macros Preview */}
                {analyzedMacros && analyzedSuccess && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex gap-3 p-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-cyan-300">
                      <Beef size={12} /> {analyzedMacros.protein}g prot
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-purple-300">
                      <Wheat size={12} /> {analyzedMacros.carbs}g carbs
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-pink-300">
                      <Droplets size={12} /> {analyzedMacros.fat}g gord
                    </div>
                  </motion.div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-purple-400 font-bold tracking-wide">Foto do Prato (IA Gemini)</label>
                  
                  <div className="flex gap-3 items-center">
                    <div 
                      className="w-16 h-16 rounded-xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors overflow-hidden relative flex-shrink-0"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {newMealImage && !newMealImage.includes('unsplash.com') ? (
                        <img src={newMealImage} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <Camera size={20} className="text-gray-400 mb-1" />
                          <span className="text-[8px] text-gray-400 uppercase font-bold">Foto</span>
                        </>
                      )}
                    </div>
                    
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                    />

                    <Button 
                      type="button" 
                      variant="secondary" 
                      className="flex-1 border-purple-500/30 text-purple-300 hover:bg-purple-500/10 justify-center h-16"
                      onClick={handleAnalyzeMeal}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <><Loader2 size={16} className="animate-spin" /> Analisando...</>
                      ) : (
                        <><Sparkles size={16} className="text-purple-400" /> Analisar com IA</>
                      )}
                    </Button>
                  </div>
                  
                  {/* Presets */}
                  <div className="flex gap-2 overflow-x-auto pb-1 mt-2">
                    {foodImagePresets.map((img) => (
                      <button
                        key={img.name}
                        type="button"
                        onClick={() => setNewMealImage(img.url)}
                        className={`text-[9px] px-2 py-1 rounded border transition-all flex-shrink-0 ${
                          newMealImage === img.url
                            ? 'bg-white/10 text-white border-white/30'
                            : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300'
                        }`}
                      >
                        {img.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="secondary" size="md" type="button" onClick={() => setShowAddForm(false)}>
                  Cancelar
                </Button>
                <Button variant="primary" size="md" type="submit">
                  Adicionar
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* MEAL CARDS GRID */}
        <div className="space-y-3">
          {meals.map((meal) => {
            const isCompleted = meal.status === 'Completo';
            return (
              <GlassCard
                key={meal.id}
                variant="hover"
                padding="sm"
                className="group flex items-center justify-between p-4"
                id={`meal-row-${meal.id}`}
              >
                {/* Visual reflecting glass shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/2 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                <div className="flex items-center gap-4">
                  {/* Photo */}
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 relative flex-shrink-0">
                    <img
                      src={meal.image}
                      alt={meal.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white font-display">{meal.name}</h4>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      <span className="flex items-center gap-1 font-mono">
                        <Clock size={12} className="text-cyan-400" /> {meal.time}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-mono text-purple-300">
                        <Flame size={12} className="text-purple-400" /> {meal.calories} kcal
                      </span>
                    </div>
                    {/* Show macros if available */}
                    {meal.macros && (
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[9px] text-cyan-400/70 font-mono">P:{meal.macros.protein}g</span>
                        <span className="text-[9px] text-purple-400/70 font-mono">C:{meal.macros.carbs}g</span>
                        <span className="text-[9px] text-pink-400/70 font-mono">G:{meal.macros.fat}g</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Custom quick delete for newly logged items */}
                  {meal.id !== 'm1' && meal.id !== 'm2' && meal.id !== 'm3' && (
                    <button
                      onClick={() => onDeleteMeal(meal.id)}
                      className="p-2 text-gray-500 hover:text-red-400 rounded-full hover:bg-white/5 transition-all"
                      title="Deletar alimento"
                      aria-label={`Deletar ${meal.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}

                  <button
                    onClick={() => onToggleMeal(meal.id)}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all border ${
                      isCompleted
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                        : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
                    }`}
                    id={`meal-status-btn-${meal.id}`}
                  >
                    {isCompleted ? 'Completo' : 'Pendente'}
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
