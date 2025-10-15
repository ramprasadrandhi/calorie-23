import type { User, Goal, Meal, DailyProgress, Badge } from "../shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Omit<User, 'id'>): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User | undefined>;
  
  // Goal methods
  createGoal(goal: Omit<Goal, 'id'>): Promise<Goal>;
  getActiveGoal(userId: number): Promise<Goal | undefined>;
  updateGoal(id: number, updates: Partial<Goal>): Promise<Goal | undefined>;
  getUserGoals(userId: number): Promise<Goal[]>;
  
  // Meal methods
  addMeal(meal: Omit<Meal, 'id'>): Promise<Meal>;
  getMealsByDate(userId: number, date: string): Promise<Meal[]>;
  getMealsByDateRange(userId: number, startDate: string, endDate: string): Promise<Meal[]>;
  
  // Daily Progress methods
  getDailyProgress(userId: number, date: string): Promise<DailyProgress | undefined>;
  updateDailyProgress(progress: Omit<DailyProgress, 'id'>): Promise<DailyProgress>;
  getProgressHistory(userId: number, days: number): Promise<DailyProgress[]>;
  
  // Badge methods
  getUserBadges(userId: number): Promise<Badge[]>;
  awardBadge(userId: number, badge: Badge): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private goals: Map<number, Goal> = new Map();
  private meals: Map<number, Meal> = new Map();
  private dailyProgress: Map<string, DailyProgress> = new Map();
  private userBadges: Map<number, Badge[]> = new Map();
  
  private userIdCounter = 1;
  private goalIdCounter = 1;
  private mealIdCounter = 1;
  private progressIdCounter = 1;

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async createUser(user: Omit<User, 'id'>): Promise<User> {
    const newUser: User = { ...user, id: this.userIdCounter++ };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Goal methods
  async createGoal(goal: Omit<Goal, 'id'>): Promise<Goal> {
    const newGoal: Goal = { ...goal, id: this.goalIdCounter++ };
    this.goals.set(newGoal.id, newGoal);
    
    await this.updateUser(goal.userId, { 
      activeGoalId: newGoal.id,
      currentWeight: goal.startWeight 
    });
    
    return newGoal;
  }

  async getActiveGoal(userId: number): Promise<Goal | undefined> {
    return Array.from(this.goals.values()).find(g => g.userId === userId && g.isActive);
  }

  async updateGoal(id: number, updates: Partial<Goal>): Promise<Goal | undefined> {
    const goal = this.goals.get(id);
    if (!goal) return undefined;
    const updated = { ...goal, ...updates };
    this.goals.set(id, updated);
    return updated;
  }

  async getUserGoals(userId: number): Promise<Goal[]> {
    return Array.from(this.goals.values()).filter(g => g.userId === userId);
  }

  // Meal methods
  async addMeal(meal: Omit<Meal, 'id'>): Promise<Meal> {
    const newMeal: Meal = { ...meal, id: this.mealIdCounter++ };
    this.meals.set(newMeal.id, newMeal);
    return newMeal;
  }

  async getMealsByDate(userId: number, date: string): Promise<Meal[]> {
    return Array.from(this.meals.values()).filter(
      m => m.userId === userId && m.date === date
    );
  }

  async getMealsByDateRange(userId: number, startDate: string, endDate: string): Promise<Meal[]> {
    return Array.from(this.meals.values()).filter(
      m => m.userId === userId && m.date >= startDate && m.date <= endDate
    );
  }

  // Daily Progress methods
  async getDailyProgress(userId: number, date: string): Promise<DailyProgress | undefined> {
    return this.dailyProgress.get(`${userId}-${date}`);
  }

  async updateDailyProgress(progress: Omit<DailyProgress, 'id'>): Promise<DailyProgress> {
    const key = `${progress.userId}-${progress.date}`;
    const existing = this.dailyProgress.get(key);
    const updated: DailyProgress = existing 
      ? { ...existing, ...progress }
      : { ...progress, id: this.progressIdCounter++ };
    this.dailyProgress.set(key, updated);
    return updated;
  }

  async getProgressHistory(userId: number, days: number): Promise<DailyProgress[]> {
    const today = new Date();
    const results: DailyProgress[] = [];
    
    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const progress = this.dailyProgress.get(`${userId}-${dateStr}`);
      if (progress) results.push(progress);
    }
    
    return results.reverse();
  }

  // Badge methods
  async getUserBadges(userId: number): Promise<Badge[]> {
    return this.userBadges.get(userId) || [];
  }

  async awardBadge(userId: number, badge: Badge): Promise<void> {
    const badges = this.userBadges.get(userId) || [];
    if (!badges.find(b => b.id === badge.id)) {
      badges.push(badge);
      this.userBadges.set(userId, badges);
    }
  }
}

export const storage = new MemStorage();

async function initializeSeedData() {
  const existingUser = await storage.getUser(1);
  if (!existingUser) {
    await storage.createUser({
      name: "Test User",
      email: "test@example.com",
      age: 25,
      weight: 70,
      height: 170,
      gender: "male",
      currentWeight: 70,
    });
    console.log("Seed user created with ID: 1");
  }
}

initializeSeedData();
