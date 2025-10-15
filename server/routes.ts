import type { Express } from "express";
import { createServer, type Server } from "http";
import { analyzeCaloriesSchema, createGoalSchema, addMealSchema } from "../shared/schema";
import { storage } from "./storage";
import { calculateBMR, calculateDailyCalorieTarget, validateTargetWeight } from "./utils/calories";

export function registerRoutes(app: Express): Server {
  
  app.post("/api/goals", async (req, res) => {
    try {
      const data = createGoalSchema.parse(req.body);
      const userId = 1;
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const validation = validateTargetWeight(user.weight, data.targetWeight, data.goalType);
      if (!validation.valid) {
        return res.status(400).json({ error: validation.message });
      }

      const existingGoal = await storage.getActiveGoal(userId);
      if (existingGoal) {
        await storage.updateGoal(existingGoal.id, { isActive: false });
      }

      const bmr = calculateBMR(user.weight, user.height, user.age, user.gender);
      const dailyCalorieTarget = calculateDailyCalorieTarget(bmr, data.goalType);

      const goal = await storage.createGoal({
        userId,
        goalType: data.goalType,
        targetWeight: data.targetWeight,
        startWeight: user.weight,
        duration: data.duration,
        dietType: data.dietType,
        dailyCalorieTarget,
        startDate: new Date().toISOString().split('T')[0],
        daysRemaining: data.duration,
        isActive: true,
      });

      res.json(goal);
    } catch (error) {
      console.error("Error creating goal:", error);
      res.status(400).json({ error: error instanceof Error ? error.message : "Invalid request" });
    }
  });

  app.get("/api/goals/active", async (req, res) => {
    try {
      const userId = 1;
      const goal = await storage.getActiveGoal(userId);
      
      if (!goal) {
        return res.json(null);
      }

      const { updateGoalDaysRemaining } = await import("./utils/goalProgress");
      const updatedDaysRemaining = updateGoalDaysRemaining(goal.startDate, goal.duration);
      
      if (updatedDaysRemaining !== goal.daysRemaining) {
        await storage.updateGoal(goal.id, { daysRemaining: updatedDaysRemaining });
        goal.daysRemaining = updatedDaysRemaining;
      }

      res.json(goal);
    } catch (error) {
      console.error("Error fetching active goal:", error);
      res.status(500).json({ error: "Failed to fetch goal" });
    }
  });

  app.post("/api/meals", async (req, res) => {
    try {
      const data = addMealSchema.parse(req.body);
      const userId = 1;

      const totalCalories = data.foods.reduce((sum: number, food: any) => sum + (food.nf_calories || 0), 0);
      const totalProtein = data.foods.reduce((sum: number, food: any) => sum + (food.nf_protein || 0), 0);
      const totalCarbs = data.foods.reduce((sum: number, food: any) => sum + (food.nf_total_carbohydrate || 0), 0);
      const totalFat = data.foods.reduce((sum: number, food: any) => sum + (food.nf_total_fat || 0), 0);

      const meal = await storage.addMeal({
        userId,
        mealType: data.mealType,
        date: data.date,
        foods: data.foods,
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFat,
      });

      const todaysMeals = await storage.getMealsByDate(userId, data.date);
      const dailyCalories = todaysMeals.reduce((sum, m) => sum + m.totalCalories, 0);

      const activeGoal = await storage.getActiveGoal(userId);
      const caloriesTarget = activeGoal?.dailyCalorieTarget || 2000;

      let status: "on_track" | "exceeded" | "below_target" = "on_track";
      if (dailyCalories > caloriesTarget) {
        status = "exceeded";
      } else if (dailyCalories < caloriesTarget * 0.8) {
        status = "below_target";
      }

      await storage.updateDailyProgress({
        userId,
        date: data.date,
        caloriesConsumed: dailyCalories,
        caloriesTarget,
        status,
        mealsLogged: todaysMeals.length,
      });

      res.json(meal);
    } catch (error) {
      console.error("Error adding meal:", error);
      res.status(400).json({ error: error instanceof Error ? error.message : "Invalid request" });
    }
  });

  app.get("/api/meals/today", async (req, res) => {
    try {
      const userId = 1;
      const today = new Date().toISOString().split('T')[0];
      const meals = await storage.getMealsByDate(userId, today);
      res.json(meals);
    } catch (error) {
      console.error("Error fetching meals:", error);
      res.status(500).json({ error: "Failed to fetch meals" });
    }
  });

  app.get("/api/progress/today", async (req, res) => {
    try {
      const userId = 1;
      const today = new Date().toISOString().split('T')[0];
      const progress = await storage.getDailyProgress(userId, today);
      res.json(progress || null);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.get("/api/progress/history", async (req, res) => {
    try {
      const userId = 1;
      const days = parseInt(req.query.days as string) || 30;
      const history = await storage.getProgressHistory(userId, days);
      res.json(history);
    } catch (error) {
      console.error("Error fetching progress history:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  app.get("/api/badges", async (req, res) => {
    try {
      const userId = 1;
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ error: "Failed to fetch badges" });
    }
  });

  app.post("/api/analyze-calories", async (req, res) => {
    try {
      const { query } = analyzeCaloriesSchema.parse(req.body);
      
      const appId = process.env.NUTRITIONIX_APP_ID;
      const apiKey = process.env.NUTRITIONIX_API_KEY;

      if (!appId || !apiKey) {
        return res.status(500).json({ 
          error: "Nutritionix API credentials not configured" 
        });
      }

      const response = await fetch("https://trackapi.nutritionix.com/v2/natural/nutrients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-app-id": appId,
          "x-app-key": apiKey,
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Nutritionix API error:", errorText);
        return res.status(response.status).json({ 
          error: "Failed to analyze food. Please try again." 
        });
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Error analyzing calories:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Invalid request" 
      });
    }
  });
  
  const httpServer = createServer(app);
  return httpServer;
}
