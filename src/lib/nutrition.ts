/**
 * Nutrition calculation utilities for FitFlow.
 * 
 * Implements Mifflin-St Jeor equation for TMB (Basal Metabolic Rate),
 * TDEE (Total Daily Energy Expenditure) with activity multipliers,
 * and goal-adjusted macro distribution.
 */

import { Gender, Goal, ActivityLevel, MacroNutrients, UserProfile } from '../types';

// Activity level multipliers for TDEE calculation
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  [ActivityLevel.Sedentario]: 1.2,
  [ActivityLevel.LevementeAtivo]: 1.375,
  [ActivityLevel.ModeramenteAtivo]: 1.55,
  [ActivityLevel.MuitoAtivo]: 1.725,
  [ActivityLevel.ExtremamenteAtivo]: 1.9,
};

/**
 * Mifflin-St Jeor equation for Basal Metabolic Rate (TMB/BMR).
 * More accurate than Harris-Benedict for most populations.
 * 
 * Male:   10 × weight(kg) + 6.25 × height(cm) − 5 × age − 5
 * Female: 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161
 */
export function calculateTMB(
  weight: number,
  height: number,
  age: number,
  gender: Gender,
): number {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return gender === Gender.Masculino ? base + 5 : base - 161;
}

/**
 * Total Daily Energy Expenditure = TMB × Activity Multiplier
 */
export function calculateTDEE(
  weight: number,
  height: number,
  age: number,
  gender: Gender,
  activityLevel: ActivityLevel,
): number {
  const tmb = calculateTMB(weight, height, age, gender);
  return Math.round(tmb * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function calculateCalorieTarget(tdee: number, goal: Goal): number {
  switch (goal) {
    case Goal.PerderPeso:
      // Déficit de 500 kcal para perda de gordura
      return Math.round(tdee - 500);
    case Goal.GanharMassa:
      // Superávit de 500 kcal para hipertrofia
      return Math.round(tdee + 500);
    case Goal.FicarEmForma:
    case Goal.ReduzirEstresse:
    default:
      // Manutenção = GET
      return tdee;
  }
}

/**
 * Macro distribution based on goal.
 * 
 * Returns grams of each macronutrient based on calorie target.
 * 
 * Perder Peso:      40% protein / 30% carbs / 30% fat (high protein for satiety)
 * Ganhar Massa:     30% protein / 45% carbs / 25% fat (carbs for energy/recovery)
 * Ficar em Forma:   30% protein / 40% carbs / 30% fat (balanced)
 * Reduzir Estresse: 25% protein / 45% carbs / 30% fat (more carbs for serotonin)
 */
export function calculateMacros(calorieTarget: number, goal: Goal): MacroNutrients {
  let proteinPct: number;
  let carbsPct: number;
  let fatPct: number;

  switch (goal) {
    case Goal.PerderPeso:
      // Proteína Alta (45%), Carboidrato Baixo/Médio (25%), Gordura Média (30%)
      proteinPct = 0.45;
      carbsPct = 0.25;
      fatPct = 0.30;
      break;
    case Goal.GanharMassa:
      // Proteína Alta (30%), Carboidrato Alto (50%), Gordura Média (20%)
      proteinPct = 0.30;
      carbsPct = 0.50;
      fatPct = 0.20;
      break;
    case Goal.ReduzirEstresse:
      proteinPct = 0.25;
      carbsPct = 0.45;
      fatPct = 0.30;
      break;
    case Goal.FicarEmForma:
    default:
      // Proteína Média/Alta (35%), Carboidrato Médio (35%), Gordura Média (30%)
      proteinPct = 0.35;
      carbsPct = 0.35;
      fatPct = 0.30;
      break;
  }

  // Protein/Carbs = 4 kcal/g, Fat = 9 kcal/g
  return {
    protein: Math.round((calorieTarget * proteinPct) / 4),
    carbs: Math.round((calorieTarget * carbsPct) / 4),
    fat: Math.round((calorieTarget * fatPct) / 9),
    fiber: Math.round(calorieTarget / 1000 * 14), // ~14g fiber per 1000 kcal
  };
}

/**
 * Convenience function: get the full nutrition plan from a UserProfile.
 */
export function getNutritionPlan(profile: UserProfile) {
  const tdee = calculateTDEE(
    profile.weight,
    profile.height,
    profile.age,
    profile.gender,
    profile.activityLevel,
  );
  const calorieTarget = calculateCalorieTarget(tdee, profile.goal);
  const macros = calculateMacros(calorieTarget, profile.goal);

  return {
    tmb: calculateTMB(profile.weight, profile.height, profile.age, profile.gender),
    tdee,
    calorieTarget,
    macros,
  };
}

/**
 * Calculate consumed macros from a list of meals.
 */
export function calculateConsumedMacros(
  meals: { calories: number; macros?: MacroNutrients; status: string }[]
): { calories: number; macros: MacroNutrients } {
  const completedMeals = meals.filter(m => m.status === 'Completo');

  const totalCalories = completedMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalMacros: MacroNutrients = {
    protein: completedMeals.reduce((sum, m) => sum + (m.macros?.protein || 0), 0),
    carbs: completedMeals.reduce((sum, m) => sum + (m.macros?.carbs || 0), 0),
    fat: completedMeals.reduce((sum, m) => sum + (m.macros?.fat || 0), 0),
    fiber: completedMeals.reduce((sum, m) => sum + (m.macros?.fiber || 0), 0),
  };

  return { calories: totalCalories, macros: totalMacros };
}

/**
 * Activity level descriptions for UI display.
 */
export const ACTIVITY_LEVEL_DESCRIPTIONS: Record<ActivityLevel, string> = {
  [ActivityLevel.Sedentario]: 'Pouco ou nenhum exercício',
  [ActivityLevel.LevementeAtivo]: 'Exercício leve 1-3 dias/semana',
  [ActivityLevel.ModeramenteAtivo]: 'Exercício moderado 3-5 dias/semana',
  [ActivityLevel.MuitoAtivo]: 'Exercício intenso 6-7 dias/semana',
  [ActivityLevel.ExtremamenteAtivo]: 'Exercício muito intenso + trabalho físico',
};

/**
 * Sugere um plano de treinos baseado no objetivo do usuário.
 */
export function suggestWorkoutPlan(goal: Goal): { focus: string; frequency: string; type: string } {
  switch (goal) {
    case Goal.PerderPeso:
      return {
        focus: 'Queima Calórica & Preservação Muscular',
        frequency: '4-5 dias/semana',
        type: 'Musculação (3x) + Cardio/HIIT (2x)',
      };
    case Goal.GanharMassa:
      return {
        focus: 'Hipertrofia & Força',
        frequency: '5-6 dias/semana',
        type: 'Treino de Força (Divisão ABC/ABCD) + Descanso ativo',
      };
    case Goal.ReduzirEstresse:
      return {
        focus: 'Mobilidade & Bem-estar',
        frequency: '3-4 dias/semana',
        type: 'Yoga, Pilates, Alongamento + Caminhadas leves',
      };
    case Goal.FicarEmForma:
    default:
      return {
        focus: 'Condicionamento Físico Geral',
        frequency: '4 dias/semana',
        type: 'Treino Funcional + Musculação + Cardio moderado',
      };
  }
}

/**
 * Estima o tempo para alcançar a meta em semanas.
 * Assume um déficit/superávit de ~500kcal/dia, o que resulta em ~0.5kg/semana de alteração.
 */
export function estimateTime(weight: number, targetWeight: number, goal: Goal): { weeks: number; text: string } {
  const diff = Math.abs(weight - targetWeight);

  if (diff < 0.5) {
    return { weeks: 0, text: 'Meta já alcançada ou muito próxima! Foque na manutenção.' };
  }

  // Com 500kcal de déficit/superávit, altera-se cerca de 0.5kg por semana
  const weeksToGoal = Math.round(diff / 0.5);

  let goalText = '';
  if (goal === Goal.PerderPeso && weight > targetWeight) {
    goalText = `Com o déficit calórico de 500 kcal planejado, a estimativa é perder ~0.5kg por semana. Você atingirá a meta em cerca de ${weeksToGoal} semanas.`;
  } else if (goal === Goal.GanharMassa && targetWeight > weight) {
    goalText = `Com o superávit calórico de 500 kcal, a estimativa é um ganho limpo de ~0.5kg por semana. Você atingirá a meta em cerca de ${weeksToGoal} semanas.`;
  } else if (goal === Goal.PerderPeso && targetWeight >= weight) {
    goalText = 'Atenção: Sua meta é Perder Peso, mas o peso alvo é maior ou igual ao atual.';
    return { weeks: 0, text: goalText };
  } else if (goal === Goal.GanharMassa && weight >= targetWeight) {
    goalText = 'Atenção: Sua meta é Ganhar Massa, mas o peso alvo é menor ou igual ao atual.';
    return { weeks: 0, text: goalText };
  } else {
    // Para FicarEmForma ou ReduzirEstresse, o foco não é peso
    return { weeks: 0, text: 'Para o seu objetivo de manutenção e saúde, o foco deve ser a consistência diária e a melhora na disposição.' };
  }

  return { weeks: weeksToGoal, text: goalText };
}

import { WeeklyMenu, DayMenu, DailyMeal, DietIngredient } from '../types';
import { baseDiets } from './diets';

/**
 * Generates a personalized weekly menu by scaling the base diet to the user's TDEE.
 */
export function generateWeeklyMenu(profile: UserProfile): WeeklyMenu {
  const nutritionPlan = getNutritionPlan(profile);
  const targetKcal = nutritionPlan.calorieTarget;

  // Find the base diet that matches the goal (or default to Manutenção)
  let baseDiet = baseDiets.find(d => d.dietType === profile.goal) || baseDiets[2];

  // Deep clone to avoid mutating the base template
  const personalizedDiet: WeeklyMenu = JSON.parse(JSON.stringify(baseDiet));
  personalizedDiet.id = `weekly_${Date.now()}`;

  // Scale each day
  Object.keys(personalizedDiet.days).forEach(dayKey => {
    const day = personalizedDiet.days[dayKey];

    // Calculate total base calories for fixed and scalable ingredients
    let fixedKcal = 0;
    let scalableKcal = 0;

    day.meals.forEach(meal => {
      // We approximate the calories of scalable vs fixed by looking at macros or dividing evenly if not possible.
      // Since we don't have individual ingredient macros in the base struct, we'll approximate 
      // the meal's scalable ratio by counting scalable vs fixed items, or just use a global meal multiplier.
      // Better approximation: count how many items are scalable.
      const totalItems = meal.items.length;
      const scalableItems = meal.items.filter(i => i.scalable).length;
      const scalableRatio = totalItems > 0 ? scalableItems / totalItems : 0;

      scalableKcal += meal.macros.kcal * scalableRatio;
      fixedKcal += meal.macros.kcal * (1 - scalableRatio);
    });

    // Calculate multiplier for scalable ingredients to hit the target calorie goal
    let multiplier = 1;
    if (scalableKcal > 0) {
      const targetScalableKcal = Math.max(0, targetKcal - fixedKcal);
      multiplier = targetScalableKcal / scalableKcal;
    }

    // Apply multiplier to scalable ingredients and update meal macros
    day.meals.forEach(meal => {
      const totalItems = meal.items.length;
      const scalableItems = meal.items.filter(i => i.scalable).length;
      const scalableRatio = totalItems > 0 ? scalableItems / totalItems : 0;

      meal.items.forEach(item => {
        if (item.scalable) {
          item.amount = Math.round(item.amount * multiplier);
        }
      });

      // Update the meal macros based on the multiplier
      const newMealKcal = (meal.macros.kcal * (1 - scalableRatio)) + (meal.macros.kcal * scalableRatio * multiplier);
      const macroMultiplier = newMealKcal / meal.macros.kcal;

      meal.macros.kcal = Math.round(newMealKcal);
      meal.macros.protein = Math.round(meal.macros.protein * macroMultiplier);
      meal.macros.carbs = Math.round(meal.macros.carbs * macroMultiplier);
      meal.macros.fat = Math.round(meal.macros.fat * macroMultiplier);
    });
  });

  return personalizedDiet;
}
