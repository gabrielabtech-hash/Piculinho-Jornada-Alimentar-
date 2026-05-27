export type ThemeType = 'dinossauro' | 'carrinho' | 'princesa' | 'animal' | 'espaco' | 'fazendinha' | 'superheroi' | 'monstrinho';

export interface ChildProfile {
  id: string;
  name: string;
  ageYears: number;
  ageMonths: number;
  sensorySensitivities: string[]; // e.g., 'crocante', 'mole', 'vermelho', 'forte'
  acceptedFoods: string[];
  refusedFoods: string[];
  favoriteTheme: ThemeType;
  preferredSound: 'suave' | 'mario' | 'silencioso';
  favoriteReinforcers: string[]; // e.g., 'estrelas', 'adesivos', 'palmas'
  points: number;
  level: number;
  responsibleEmail?: string; // Responsible email login support
  dailyStreak?: number;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: 'pareamento' | 'imitacao' | 'mando' | 'tato' | 'instrucao' | 'tolerancia' | 'aproximacao';
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  instructionsForMothers: string;
  rewardPoints: number;
}

export interface AcceptStep {
  level: number;
  label: string;
  description: string;
  icon: string;
  happyPrompt: string;
}

export interface FoodProgress {
  id: string;
  foodName: string;
  category: 'frutas' | 'verduras' | 'legumes' | 'cafe_da_manha' | 'almoco' | 'bebidas' | 'jantar' | 'lanches' | 'sobremesas' | 'carboidratos' | 'proteinas' | 'outros';
  imagePlaceholder: string;
  currentLevel: number; // 0 to 9
  history: {
    date: string;
    levelReached: number;
    behaviorNote?: string;
  }[];
  characteristics?: ('crocante' | 'macio' | 'gelado' | 'quente' | 'doce' | 'azedo' | 'colorido' | 'cremoso')[];
  narration?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  textureType: 'crocante' | 'pastosa' | 'colorida' | 'suave' | 'lisa' | 'solida';
  hiddenVeggie: boolean;
  prepTimeMinutes: number;
  difficulty: 'facil' | 'medio' | 'divertido';
  ingredients: string[];
  steps: string[];
  sensoryTips: string;
  substitutions: string[];
  category?: 'crocante' | 'pastosa' | 'liquida' | 'doce_saudavel' | 'proteica' | 'cafe_da_manha' | 'divertida' | 'sensorial';
  unlocked?: boolean;
}

export interface DailyRoutineStep {
  id: string;
  title: string;
  description: string;
  iconName: string;
  timeEstimateSeconds: number;
  completed: boolean;
}

export interface BehaviorLog {
  id: string;
  date: string;
  foodName: string;
  levelReached: number;
  reaction: 'feliz' | 'neutro' | 'recusa_suave' | 'crise_sensorial';
  reinforcersUsed: string[];
  notes: string;
}

export interface Sticker {
  id: string;
  name: string;
  emoji: string;
  sound: string;
  category: string;
  unlockedAtPoints: number;
}
