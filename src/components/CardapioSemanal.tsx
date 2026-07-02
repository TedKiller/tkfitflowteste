import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WeeklyMenu, UserProfile } from '../types';
import GlassCard from './ui/GlassCard';
import Button from './ui/Button';
import { useToast } from './ui/Toast';
import { ShoppingCart, CheckCircle2, ChevronRight, Check } from 'lucide-react';
import { generateWeeklyMenu } from '../lib/nutrition';

interface CardapioSemanalProps {
  profile: UserProfile;
  weeklyMenu: WeeklyMenu | null;
  onUpdateMenu: (menu: WeeklyMenu) => void;
}

const DIAS_SEMANA = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
const DIAS_LABELS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export default function CardapioSemanal({ profile, weeklyMenu, onUpdateMenu }: CardapioSemanalProps) {
  const { addToast } = useToast();
  
  // Use current day as default or Monday
  const currentDayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const [activeDay, setActiveDay] = useState(DIAS_SEMANA[currentDayIndex]);
  const [showShoppingList, setShowShoppingList] = useState(false);

  // If no menu exists, generate one based on profile
  React.useEffect(() => {
    if (!weeklyMenu || !weeklyMenu.days) {
      const newMenu = generateWeeklyMenu(profile);
      onUpdateMenu(newMenu);
    }
  }, [profile, weeklyMenu, onUpdateMenu]);

  if (!weeklyMenu || !weeklyMenu.days) return null;

  const currentDayMenu = weeklyMenu.days[activeDay];

  const handleToggleMeal = (mealId: string) => {
    if (!weeklyMenu.days) return;
    const newMenu = { ...weeklyMenu };
    const day = newMenu.days[activeDay];
    
    if (day && day.meals) {
      day.meals = day.meals.map(m => {
        if (m.id === mealId) {
          return { ...m, consumed: !m.consumed };
        }
        return m;
      });
    }

    onUpdateMenu(newMenu);
  };

  // Generate Shopping List Data
  const shoppingList = useMemo(() => {
    const list: Record<string, { amount: number, unit: string }> = {};
    
    DIAS_SEMANA.forEach(dayKey => {
      const day = weeklyMenu?.days?.[dayKey];
      day?.meals?.forEach(meal => {
        meal.items?.forEach(item => {
          const key = `${item.name}|${item.unit}`;
          if (!list[key]) {
            list[key] = { amount: 0, unit: item.unit };
          }
          list[key].amount += item.amount;
        });
      });
    });

    return Object.keys(list).map(key => {
      const [name, unit] = key.split('|');
      return { name, amount: list[key].amount, unit };
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [weeklyMenu]);

  return (
    <div className="space-y-6">
      {/* HEADER WITH SHOPPING LIST BUTTON */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-display font-bold text-white tracking-tight">Cardápio da Semana</h3>
        <Button
          variant="secondary"
          size="sm"
          icon={<ShoppingCart size={14} />}
          onClick={() => setShowShoppingList(true)}
          className="text-amber-400 bg-amber-400/10 border-amber-400/20 hover:bg-amber-400/20"
        >
          Lista de Compras
        </Button>
      </div>

      {/* CALENDAR NAVIGATION */}
      <div className="flex justify-between items-center bg-white/5 p-2 rounded-2xl border border-white/10">
        {DIAS_SEMANA.map((day, idx) => {
          const isActive = day === activeDay;
          return (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex flex-col items-center justify-center w-11 h-14 rounded-xl transition-all duration-300 relative ${
                isActive 
                  ? 'bg-gradient-to-b from-purple-500 to-cyan-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                  : 'hover:bg-white/10'
              }`}
            >
              <span className={`text-[10px] font-bold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                {DIAS_LABELS[idx]}
              </span>
              {/* Optional indicator if all meals complete (could compute this) */}
            </button>
          );
        })}
      </div>

      {/* MEALS LIST */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {currentDayMenu?.meals.length > 0 ? (
            currentDayMenu.meals.map((meal) => (
              <GlassCard key={meal.id} padding="md" className={`relative overflow-hidden transition-all duration-300 ${meal.consumed ? 'border-emerald-500/30' : 'border-white/10'}`}>
                
                {meal.consumed && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-sm font-display font-bold text-white">{meal.name}</h4>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 font-mono mt-0.5">
                      {meal.time} • {meal.macros.kcal} kcal
                    </span>
                  </div>
                  
                  {/* Interactive Checkbox */}
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleToggleMeal(meal.id)}
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      meal.consumed 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' 
                        : 'border-white/20 hover:border-white/40'
                    }`}
                  >
                    {meal.consumed && <Check size={14} strokeWidth={3} />}
                  </motion.button>
                </div>

                {/* Ingredients List */}
                <div className="space-y-1.5 mb-4">
                  {meal.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-[11px] px-2 py-1 bg-white/5 rounded-md">
                      <span className="text-gray-300">{item.name}</span>
                      <span className="font-mono font-semibold text-white">
                        {item.amount} {item.unit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Macros Preview */}
                <div className="flex gap-3 pt-3 border-t border-white/10">
                  <span className="text-[10px] font-mono text-cyan-400">P:{meal.macros.protein}g</span>
                  <span className="text-[10px] font-mono text-purple-400">C:{meal.macros.carbs}g</span>
                  <span className="text-[10px] font-mono text-pink-400">G:{meal.macros.fat}g</span>
                </div>
              </GlassCard>
            ))
          ) : (
            <div className="text-center py-10 text-gray-500 text-sm">
              Nenhuma refeição configurada para este dia.
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* SHOPPING LIST MODAL */}
      <AnimatePresence>
        {showShoppingList && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-[#121724] border border-white/10 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[80vh]"
            >
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingCart className="text-amber-400" /> Lista de Compras
                </h2>
                <button 
                  onClick={() => setShowShoppingList(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="overflow-y-auto pr-2 space-y-2 flex-1 scrollbar-thin">
                {shoppingList.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-white/5 hover:bg-white/10 transition-colors rounded-xl border border-white/5">
                    <span className="text-sm text-gray-200">{item.name}</span>
                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md">
                      {Math.ceil(item.amount)} {item.unit}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-white/10">
                <Button variant="primary" className="w-full" onClick={() => {
                  addToast({ type: 'success', title: 'Exportado', message: 'Lista enviada para o seu WhatsApp!' });
                  setShowShoppingList(false);
                }}>
                  Exportar Lista
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
