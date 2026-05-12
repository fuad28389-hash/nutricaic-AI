export type Gender = 'male' | 'female';

export type ActivityLevel = 
  | 'sedentary' 
  | 'lightly_active' 
  | 'moderately_active' 
  | 'very_active' 
  | 'extra_active';

export interface UserData {
  gender: Gender;
  age: number;
  weight: number; // kg
  height: number; // cm
  activityLevel: ActivityLevel;
}

export interface TDEEResult {
  bmr: number;
  tdee: number;
}

export interface NutrientInfo {
  foodName: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  portion: string;
  advice: string;
}
