/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Gender {
  Masculino = 'Masculino',
  Feminino = 'Feminino',
}

export enum TrainingLocation {
  Academia = 'Academia',
  Casa = 'Casa',
}

export enum Goal {
  PerderPeso = 'Perder Peso',
  GanharMassa = 'Ganhar Massa',
  FicarEmForma = 'Ficar em Forma',
  ReduzirEstresse = 'Reduzir o Estresse',
}

export enum ActivityLevel {
  Sedentario = 'Sedentário',
  LevementeAtivo = 'Levemente Ativo',
  ModeramenteAtivo = 'Moderadamente Ativo',
  MuitoAtivo = 'Muito Ativo',
  ExtremamenteAtivo = 'Extremamente Ativo',
}

// --- Novas tipagens biomecânicas para treinos femininos ---

export enum ForceVector {
  Horizontal = 'Horizontal',     // Hip Thrust, Elevação Pélvica
  Vertical = 'Vertical',         // Agachamento, Leg Press, Afundo
  ExtensaoQuadril = 'Extensão de Quadril', // Stiff, Terra Romeno
  Abducao = 'Abdução',           // Cadeira Abdutora, Abdução na Polia
}

export enum MuscleGroup {
  GluteoMaximo = 'Glúteo Máximo',
  GluteoMedio = 'Glúteo Médio',
  Quadriceps = 'Quadríceps',
  Posteriores = 'Posteriores de Coxa',
  Panturrilha = 'Panturrilha',
  Core = 'Core',
  Superiores = 'Membros Superiores',
}

export interface MacroNutrients {
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
  fiber?: number;   // grams
}

export interface UserProfile {
  name: string;
  gender: Gender;
  location: TrainingLocation;
  goal: Goal;
  age: number;
  weight: number;        // kg
  targetWeight?: number; // kg
  height: number;        // cm
  activityLevel: ActivityLevel;
  level: number;
  xp: number;
  xpNextLevel: number;
  avatar: string;
}

export interface Exercise {
  id: string;
  name: string;
  series: number;
  reps: string | number; // Changed to allow "Até a falha"
  completed: boolean;
  intensity: 'Baixa' | 'Média' | 'Alta';
  duration: string;
  image: string;
  videoUrl?: string; // New field for execution video/GIF
  description: string;
  location: TrainingLocation; // New field for DB filtering
}

export interface Workout {
  id: string;
  name: string;
  location: TrainingLocation; // New field for DB filtering
  duration: number; // in minutes
  completedPercentage: number;
  isActive: boolean;
  exercises: Exercise[];
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  macros?: MacroNutrients;
  time: string;
  image: string;
  status: 'Completo' | 'Pendente';
}

export interface Post {
  id: string;
  authorName: string;
  authorAvatar: string;
  timeAgo: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  likedByUser?: boolean;
  comments: string[];
}

// --- Novas Estruturas para Submenus de Treino ---

export interface WeeklyWorkoutPlan {
  id: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  name: string;
  frequency: string;
  focus: string;
  split: string;
  warmup?: string;
  sessions: {
    dayOrName: string;
    exercises: {
      name: string;
      series: number;
      reps: string;
    }[];
  }[];
}

export interface FemaleExercise {
  name: string;
  series: number;
  reps: string;
  type?: 'força' | 'cardio' | 'mobilidade';
  forceVector?: ForceVector;
  primaryMuscle?: MuscleGroup;
  secondaryMuscle?: MuscleGroup;
  restSeconds?: number;
  rpeSuggested?: number; // 1-10 scale
  peakContractionTip?: string;
}

export interface FemaleWorkoutPlan {
  id: string;
  objective: 'Perder Peso' | 'Ganhar Massa' | 'Melhorar Saúde' | 'Foco Glúteos' | 'Foco Coxas' | 'Glúteo Médio';
  name: string;
  focus: string;
  guidelines: string;
  icon?: string;
  sessions: {
    name: string;
    exercises: FemaleExercise[];
  }[];
}

// --- Recovery tracking ---

export interface MuscleRecovery {
  muscleGroup: MuscleGroup;
  lastTrainedAt: string; // ISO date string
  recoveryHours: number; // recommended recovery time (48-72h)
}

// --- Novas Estruturas para Cardápio Semanal ---

export interface DietIngredient {
  name: string;
  amount: number;
  unit: string;
  scalable: boolean; // if true, amount scales with user's TDEE
}

export interface DailyMeal {
  id: string;
  name: string; // e.g. 'Café da Manhã'
  consumed: boolean;
  time?: string;
  items: DietIngredient[];
  macros: {
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface DayMenu {
  meals: DailyMeal[];
}

export interface WeeklyMenu {
  id: string;
  dietType: Goal | string;
  days: Record<string, DayMenu>; // keys: 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'
}
