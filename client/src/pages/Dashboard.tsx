import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Utensils, TrendingUp, Award, LogOut, Calculator, User, Target, Leaf, Drumstick, Sprout, Flame, Plus, Calendar, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { StandaloneAnalyzeDialog } from "@/components/StandaloneAnalyzeDialog";
import { AddMealDialog } from "@/components/AddMealDialog";
import type { Goal, DailyProgress, Meal } from "@shared/schema";

const Dashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [isAnalyzeDialogOpen, setIsAnalyzeDialogOpen] = useState(false);
  const [isAddMealDialogOpen, setIsAddMealDialogOpen] = useState(false);

  const { data: activeGoal } = useQuery<Goal | null>({
    queryKey: ['/api/goals/active'],
    enabled: isAuthenticated,
  });

  const { data: todayProgress } = useQuery<DailyProgress | null>({
    queryKey: ['/api/progress/today'],
    enabled: isAuthenticated,
  });

  const { data: todayMeals = [] } = useQuery<Meal[]>({
    queryKey: ['/api/meals/today'],
    enabled: isAuthenticated,
  });

  const { data: progressHistory = [] } = useQuery<DailyProgress[]>({
    queryKey: ['/api/progress/history'],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  if (!user) return null;

  const goalTypeConfig = {
    weight_loss: { label: "Weight Loss", icon: TrendingUp, color: "text-orange-500", bgColor: "bg-orange-500/10" },
    weight_gain: { label: "Weight Gain", icon: Target, color: "text-blue-500", bgColor: "bg-blue-500/10" },
    stay_healthy: { label: "Stay Healthy", icon: Flame, color: "text-teal-500", bgColor: "bg-teal-500/10" },
  };

  const dietTypeConfig = {
    veg: { label: "Vegetarian", icon: Leaf },
    non_veg: { label: "Non-Vegetarian", icon: Drumstick },
    vegan: { label: "Vegan", icon: Sprout },
  };

  const currentGoal = activeGoal ? goalTypeConfig[activeGoal.goalType] : goalTypeConfig.stay_healthy;
  const currentDiet = activeGoal ? dietTypeConfig[activeGoal.dietType] : dietTypeConfig.non_veg;
  const caloriesConsumed = todayProgress?.caloriesConsumed || 0;
  const caloriesTarget = activeGoal?.dailyCalorieTarget || 2000;
  const caloriesPercentage = Math.min((caloriesConsumed / caloriesTarget) * 100, 100);
  
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  
  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(today.getDate() - 30);
  
  const weeklyStreak = progressHistory.filter(p => {
    const progressDate = new Date(p.date);
    return p.status === "on_track" && progressDate >= sevenDaysAgo;
  }).length;
  
  const monthlyDays = progressHistory.filter(p => {
    const progressDate = new Date(p.date);
    return p.status === "on_track" && progressDate >= thirtyDaysAgo;
  }).length;
  
  const daysCompleted = activeGoal ? (activeGoal.duration - activeGoal.daysRemaining) : 0;
  const totalDays = activeGoal?.duration || 30;
  const goalProgress = ((daysCompleted) / totalDays) * 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Utensils className="w-8 h-8 text-primary" />
              <span className="text-2xl font-heading font-bold text-foreground">Calorie Fit</span>
            </div>
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-profile-menu">
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-primary/10 text-primary font-heading font-bold">
                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-heading font-semibold" data-testid="text-user-name">{user.name}</p>
                      <p className="text-xs text-muted-foreground font-body" data-testid="text-user-email">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setLocation("/profile")} data-testid="button-profile">
                    <User className="w-4 h-4 mr-2" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                    <LogOut className="w-4 h-4 mr-2" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-2" data-testid="text-welcome-heading">
            Welcome back, {user.name}!
          </h1>
          <p className="text-xl text-muted-foreground font-body" data-testid="text-welcome-subtitle">
            Here's your fitness progress today
          </p>
        </div>

        {/* Goals Section */}
        {activeGoal ? (
          <Card className="p-6 mb-8 border-2 border-primary/20 hover-lift cursor-pointer" onClick={() => setLocation("/profile")} data-testid="card-goals">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4 flex-1">
                <div className={`p-4 rounded-xl ${currentGoal.bgColor}`} data-testid="icon-goal-type">
                  <currentGoal.icon className={`w-8 h-8 ${currentGoal.color}`} />
                </div>
                <div>
                  <h3 className="text-sm font-body text-muted-foreground mb-1" data-testid="label-goal">Your Goal</h3>
                  <p className="text-2xl font-heading font-bold text-foreground" data-testid="text-goal-type">{currentGoal.label}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full md:w-auto">
                <div className="flex items-center gap-3">
                  <currentDiet.icon className="w-5 h-5 text-primary" data-testid="icon-diet-type" />
                  <div>
                    <p className="text-xs text-muted-foreground font-body" data-testid="label-diet-type">Diet Type</p>
                    <p className="text-sm font-heading font-semibold text-foreground" data-testid="text-diet-type">{currentDiet.label}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-primary" data-testid="icon-days-remaining" />
                  <div>
                    <p className="text-xs text-muted-foreground font-body" data-testid="label-days-remaining">Days Remaining</p>
                    <p className="text-sm font-heading font-semibold text-foreground" data-testid="text-days-remaining">{activeGoal.daysRemaining} / {activeGoal.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Flame className="w-5 h-5 text-primary" data-testid="icon-daily-target" />
                  <div>
                    <p className="text-xs text-muted-foreground font-body" data-testid="label-daily-target">Daily Target</p>
                    <p className="text-sm font-heading font-semibold text-foreground" data-testid="text-daily-target">{caloriesTarget} kcal</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-6 mb-8 border-2 border-dashed border-primary/30 hover-lift cursor-pointer" onClick={() => setLocation("/profile")} data-testid="card-no-goal">
            <div className="text-center py-8">
              <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold text-foreground mb-2">No Active Goal</h3>
              <p className="text-muted-foreground font-body mb-4">Create a fitness goal to start tracking your progress</p>
              <Button onClick={() => setLocation("/profile")}>
                Create Goal
              </Button>
            </div>
          </Card>
        )}

        {/* Featured Today's Calories Card */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-2 border-primary/20 shadow-xl" data-testid="card-todays-calories">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6 flex-1">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-primary/70 shadow-lg">
                <Utensils className="w-10 h-10 text-white" data-testid="icon-calories" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-1" data-testid="label-calories">Today's Calories</p>
                <p className="text-4xl font-heading font-bold text-foreground mb-2" data-testid="text-calories">
                  {caloriesConsumed} <span className="text-2xl text-muted-foreground">/ {caloriesTarget}</span>
                </p>
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-semibold px-3 py-1 rounded-full ${caloriesConsumed <= caloriesTarget ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`} data-testid="text-calorie-status">
                    {caloriesConsumed <= caloriesTarget ? 'On track ✅' : 'Exceeded ⚠️'}
                  </p>
                </div>
              </div>
            </div>
            <Button 
              size="lg" 
              className="gap-2 shadow-lg h-14 px-8"
              onClick={() => setIsAddMealDialogOpen(true)}
              data-testid="button-add-meal"
            >
              <Plus className="w-5 h-5" />
              Add Meal
            </Button>
          </div>
          <div className="mt-6">
            <Progress value={caloriesPercentage} className="h-2" data-testid="progress-calories" />
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 hover-lift bg-gradient-to-br from-secondary/10 to-background" data-testid="card-streak">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-secondary/20">
                <Flame className="w-7 h-7 text-secondary" data-testid="icon-streak" />
              </div>
              <Sparkles className="w-5 h-5 text-secondary/50" />
            </div>
            <p className="text-sm text-muted-foreground font-body mb-1" data-testid="label-streak">Weekly Streak</p>
            <p className="text-3xl font-heading font-bold text-foreground" data-testid="text-streak">{weeklyStreak} <span className="text-lg text-muted-foreground">days</span></p>
            <p className="text-xs text-muted-foreground mt-2">Keep it up! 🔥</p>
          </Card>

          <Card className="p-6 hover-lift bg-gradient-to-br from-accent/10 to-background" data-testid="card-monthly">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-accent/20">
                <Calendar className="w-7 h-7 text-accent" data-testid="icon-monthly" />
              </div>
              <TrendingUp className="w-5 h-5 text-accent/50" />
            </div>
            <p className="text-sm text-muted-foreground font-body mb-1" data-testid="label-monthly">Monthly Progress</p>
            <p className="text-3xl font-heading font-bold text-foreground" data-testid="text-monthly">{monthlyDays} <span className="text-lg text-muted-foreground">/ 30</span></p>
            <p className="text-xs text-muted-foreground mt-2">{Math.round((monthlyDays / 30) * 100)}% completed</p>
          </Card>

          <Card className="p-6 hover-lift bg-gradient-to-br from-primary/10 to-background" data-testid="card-badges">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <Award className="w-7 h-7 text-primary" data-testid="icon-badges" />
              </div>
              <Award className="w-5 h-5 text-primary/50" />
            </div>
            <p className="text-sm text-muted-foreground font-body mb-1" data-testid="label-badges">Badges Earned</p>
            <p className="text-3xl font-heading font-bold text-foreground" data-testid="text-badges">12</p>
            <p className="text-xs text-muted-foreground mt-2">Amazing progress! 🏆</p>
          </Card>
        </div>

        {/* Progress Section */}
        <Card className="p-8 mb-8" data-testid="card-progress">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-6" data-testid="heading-progress">
            Your Progress
          </h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-heading font-semibold text-foreground" data-testid="label-progress-calories">Daily Calorie Goal</span>
                <span className="text-primary font-heading font-bold" data-testid="text-progress-calories">{caloriesConsumed} / {caloriesTarget} cal</span>
              </div>
              <Progress value={caloriesPercentage} className="h-3" data-testid="progress-calories" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-heading font-semibold text-foreground" data-testid="label-progress-weekly">Weekly Consistency</span>
                <span className="text-secondary font-heading font-bold" data-testid="text-progress-weekly">{weeklyStreak} / 7 days</span>
              </div>
              <Progress value={(weeklyStreak / 7) * 100} className="h-3" data-testid="progress-weekly" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-heading font-semibold text-foreground" data-testid="label-progress-monthly">Monthly Target</span>
                <span className="text-accent font-heading font-bold" data-testid="text-progress-monthly">{monthlyDays} / 30 days</span>
              </div>
              <Progress value={(monthlyDays / 30) * 100} className="h-3" data-testid="progress-monthly" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-heading font-semibold text-foreground" data-testid="label-progress-goal">Goal Progress</span>
                <span className={`${currentGoal.color} font-heading font-bold`} data-testid="text-progress-goal">{daysCompleted} / {totalDays} days</span>
              </div>
              <Progress value={goalProgress} className="h-3" data-testid="progress-goal" />
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-8" data-testid="card-quick-actions">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-4" data-testid="heading-quick-actions">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Button 
              data-testid="button-analyze-calories"
              className="h-auto py-4 flex-col gap-2" 
              variant="outline"
              onClick={() => setIsAnalyzeDialogOpen(true)}
            >
              <Calculator className="w-6 h-6" />
              <span className="font-semibold">Analyze Calories</span>
            </Button>
            <Button className="h-auto py-4 flex-col gap-2" variant="outline" data-testid="button-view-insights">
              <TrendingUp className="w-6 h-6" />
              <span className="font-semibold">View Insights</span>
            </Button>
            <Button className="h-auto py-4 flex-col gap-2" variant="outline" data-testid="button-my-badges">
              <Award className="w-6 h-6" />
              <span className="font-semibold">My Badges</span>
            </Button>
          </div>
        </Card>
      </main>

      <StandaloneAnalyzeDialog 
        open={isAnalyzeDialogOpen} 
        onOpenChange={setIsAnalyzeDialogOpen}
      />
      
      <AddMealDialog 
        open={isAddMealDialogOpen} 
        onOpenChange={setIsAddMealDialogOpen}
      />
    </div>
  );
};

export default Dashboard;
