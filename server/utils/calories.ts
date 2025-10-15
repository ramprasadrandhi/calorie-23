import type { GoalType, Gender } from "../../shared/schema";

export function calculateBMR(weight: number, height: number, age: number, gender: Gender): number {
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else if (gender === "female") {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 78;
  }
}

export function calculateDailyCalorieTarget(
  bmr: number,
  goalType: GoalType,
  activityMultiplier: number = 1.375
): number {
  const tdee = bmr * activityMultiplier;
  
  switch (goalType) {
    case "weight_loss":
      return Math.round(tdee - 500);
    case "weight_gain":
      return Math.round(tdee + 500);
    case "stay_healthy":
      return Math.round(tdee);
    default:
      return Math.round(tdee);
  }
}

export function calculateSuggestedDuration(
  currentWeight: number,
  targetWeight: number,
  goalType: GoalType
): number {
  const weightDiff = Math.abs(targetWeight - currentWeight);
  
  const weeklyWeightChange = goalType === "stay_healthy" ? 0 : 0.5;
  
  if (weightDiff === 0) {
    return 30;
  }
  
  const weeks = Math.ceil(weightDiff / weeklyWeightChange);
  const days = weeks * 7;
  
  return Math.max(30, Math.min(days, 365));
}

export function validateTargetWeight(
  currentWeight: number,
  targetWeight: number,
  goalType: GoalType
): { valid: boolean; message?: string } {
  const diff = Math.abs(targetWeight - currentWeight);
  
  if (goalType === "stay_healthy" && diff > 2) {
    return {
      valid: false,
      message: "For 'Stay Healthy', target weight should be within 2kg of current weight"
    };
  }
  
  if (goalType !== "stay_healthy") {
    if (diff < 5) {
      return {
        valid: false,
        message: "Target weight must differ by at least 5kg from current weight"
      };
    }
    
    if (diff > 10) {
      return {
        valid: false,
        message: "Target weight can only differ by 5-10kg from current weight"
      };
    }
  }
  
  if (goalType === "weight_loss" && targetWeight >= currentWeight) {
    return {
      valid: false,
      message: "Target weight must be less than current weight for weight loss"
    };
  }
  
  if (goalType === "weight_gain" && targetWeight <= currentWeight) {
    return {
      valid: false,
      message: "Target weight must be greater than current weight for weight gain"
    };
  }
  
  return { valid: true };
}
