import { z } from "zod";

export type GoalType = "weight_loss" | "weight_gain" | "stay_healthy";
export type DietType = "veg" | "non_veg" | "vegan";
export type MealType = "breakfast" | "lunch" | "snacks" | "dinner";
export type Gender = "male" | "female" | "other";

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  gender: Gender;
  currentWeight?: number;
  activeGoalId?: number;
}

export interface Goal {
  id: number;
  userId: number;
  goalType: GoalType;
  targetWeight: number;
  startWeight: number;
  duration: number;
  dietType: DietType;
  dailyCalorieTarget: number;
  startDate: string;
  daysRemaining: number;
  isActive: boolean;
}

export interface Meal {
  id: number;
  userId: number;
  mealType: MealType;
  date: string;
  foods: NutritionixFood[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface DailyProgress {
  id: number;
  userId: number;
  date: string;
  caloriesConsumed: number;
  caloriesTarget: number;
  status: "on_track" | "exceeded" | "below_target";
  mealsLogged: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate?: string;
}

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  age: z.number().min(13, "You must be at least 13 years old").max(120, "Please enter a valid age"),
  weight: z.number().min(20, "Please enter a valid weight").max(500, "Please enter a valid weight"),
  height: z.number().min(50, "Please enter a valid height").max(300, "Please enter a valid height"),
  gender: z.enum(["male", "female", "other"], { errorMap: () => ({ message: "Please select a gender" }) }),
});

export type SignupInput = z.infer<typeof signupSchema>;

export const createGoalSchema = z.object({
  goalType: z.enum(["weight_loss", "weight_gain", "stay_healthy"]),
  targetWeight: z.number().min(20).max(500),
  duration: z.number().min(7).max(365),
  dietType: z.enum(["veg", "non_veg", "vegan"]),
});

export type CreateGoalInput = z.infer<typeof createGoalSchema>;

export const addMealSchema = z.object({
  mealType: z.enum(["breakfast", "lunch", "snacks", "dinner"]),
  foods: z.array(z.any()),
  date: z.string(),
});

export type AddMealInput = z.infer<typeof addMealSchema>;

export interface NutritionixFood {
  food_name: string;
  serving_qty: number;
  serving_unit: string;
  serving_weight_grams: number;
  nf_calories: number;
  nf_total_fat: number;
  nf_saturated_fat: number;
  nf_cholesterol: number;
  nf_sodium: number;
  nf_total_carbohydrate: number;
  nf_dietary_fiber: number;
  nf_sugars: number;
  nf_protein: number;
  photo?: {
    thumb: string;
  };
}

export interface CalorieAnalysisResult {
  foods: NutritionixFood[];
}

export const analyzeCaloriesSchema = z.object({
  query: z.string().min(1, "Please enter a food item"),
});

export type AnalyzeCaloriesInput = z.infer<typeof analyzeCaloriesSchema>;
