export interface NutritionalInfo {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  sugar: number;
  sodium: number;
}

export type HealthRating = 'Healthy' | 'Moderate' | 'High-risk';

export interface Meal {
  id: string;
  timestamp: number;
  dishName: string;
  nutritionalInfo: NutritionalInfo;
  healthRating: HealthRating;
  imageUrl?: string;
  aiAdvice: string;
}

export interface UserProfile {
  name: string;
  medicalConditions: string[];
  dailyTargets: NutritionalInfo;
}

export const DEFAULT_TARGETS: NutritionalInfo = {
  calories: 2000,
  protein: 50,
  fat: 70,
  carbs: 250,
  sugar: 50,
  sodium: 2000,
};
