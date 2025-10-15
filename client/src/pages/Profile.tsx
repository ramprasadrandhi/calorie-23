import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Utensils, ArrowLeft, Target, User2, TrendingUp, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Goal, GoalType, DietType } from "@shared/schema";

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [goalData, setGoalData] = useState({
    goalType: "" as GoalType | "",
    targetWeight: "",
    duration: "",
    dietType: "" as DietType | "",
  });

  const { data: activeGoal } = useQuery<Goal | null>({
    queryKey: ['/api/goals/active'],
    enabled: isAuthenticated,
  });

  const createGoalMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/goals', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/goals/active'] });
      toast({
        title: "Goal Created!",
        description: "Your fitness goal has been set successfully.",
      });
      setGoalData({
        goalType: "",
        targetWeight: "",
        duration: "",
        dietType: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create goal",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  const handleCreateGoal = () => {
    if (!goalData.goalType || !goalData.targetWeight || !goalData.duration || !goalData.dietType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all goal fields",
        variant: "destructive",
      });
      return;
    }

    const targetWeightNum = Number(goalData.targetWeight);
    const durationNum = Number(goalData.duration);

    if (!user) return;

    const weightDiff = Math.abs(targetWeightNum - user.weight);
    
    if (goalData.goalType !== "stay_healthy") {
      if (weightDiff < 5) {
        toast({
          title: "Invalid Target Weight",
          description: "Target weight must differ by at least 5kg from current weight",
          variant: "destructive",
        });
        return;
      }
      
      if (weightDiff > 10) {
        toast({
          title: "Invalid Target Weight",
          description: "Target weight can only differ by 5-10kg from current weight",
          variant: "destructive",
        });
        return;
      }
    }

    if (goalData.goalType === "weight_loss" && targetWeightNum >= user.weight) {
      toast({
        title: "Invalid Target",
        description: "For weight loss, target must be less than current weight",
        variant: "destructive",
      });
      return;
    }

    if (goalData.goalType === "weight_gain" && targetWeightNum <= user.weight) {
      toast({
        title: "Invalid Target",
        description: "For weight gain, target must be greater than current weight",
        variant: "destructive",
      });
      return;
    }

    createGoalMutation.mutate({
      goalType: goalData.goalType,
      targetWeight: targetWeightNum,
      duration: durationNum,
      dietType: goalData.dietType,
    });
  };

  if (!user) return null;

  const goalTypeIcons = {
    weight_loss: { icon: TrendingUp, color: "text-orange-500", bgColor: "bg-orange-500/10", label: "Weight Loss" },
    weight_gain: { icon: Target, color: "text-blue-500", bgColor: "bg-blue-500/10", label: "Weight Gain" },
    stay_healthy: { icon: Heart, color: "text-teal-500", bgColor: "bg-teal-500/10", label: "Stay Healthy" },
  };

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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/dashboard")}
              data-testid="button-back-dashboard"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Personal Metrics Section */}
          <Card className="p-8" data-testid="card-personal-metrics">
            <div className="flex items-center gap-4 mb-6">
              <User2 className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold text-foreground">Personal Metrics</h2>
            </div>
            
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border">
              <Avatar className="w-24 h-24 border-4 border-primary/20" data-testid="avatar-user">
                <AvatarFallback className="bg-primary/10 text-primary text-3xl font-heading font-bold">
                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground" data-testid="text-user-name">{user.name}</h3>
                <p className="text-sm text-muted-foreground font-body" data-testid="text-user-email">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-muted-foreground font-body mb-1">Gender</p>
                <p className="text-lg font-heading font-semibold capitalize" data-testid="text-gender">{user.gender}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-1">Age</p>
                <p className="text-lg font-heading font-semibold" data-testid="text-age">{user.age} years</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-1">Height</p>
                <p className="text-lg font-heading font-semibold" data-testid="text-height">{user.height} cm</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-1">Current Weight</p>
                <p className="text-lg font-heading font-semibold" data-testid="text-weight">{user.currentWeight || user.weight} kg</p>
              </div>
            </div>
          </Card>

          {/* Active Goal Section */}
          {activeGoal && (
            <Card className="p-8 border-2 border-primary/20" data-testid="card-active-goal">
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-heading font-bold text-foreground">Active Goal</h2>
              </div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  {activeGoal.goalType && (
                    <>
                      <div className={`p-4 rounded-xl ${goalTypeIcons[activeGoal.goalType].bgColor}`}>
                        {(() => {
                          const Icon = goalTypeIcons[activeGoal.goalType].icon;
                          return <Icon className={`w-8 h-8 ${goalTypeIcons[activeGoal.goalType].color}`} />;
                        })()}
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-body mb-1">Goal Type</p>
                        <p className="text-2xl font-heading font-bold" data-testid="text-active-goal-type">{goalTypeIcons[activeGoal.goalType].label}</p>
                      </div>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-1">Target Weight</p>
                    <p className="text-lg font-heading font-semibold" data-testid="text-target-weight">{activeGoal.targetWeight} kg</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-1">Diet Type</p>
                    <p className="text-lg font-heading font-semibold capitalize" data-testid="text-active-diet">{activeGoal.dietType.replace('_', '-')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-1">Days Remaining</p>
                    <p className="text-lg font-heading font-semibold" data-testid="text-days-left">{activeGoal.daysRemaining} / {activeGoal.duration}</p>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Goal Creation Section */}
          <Card className="p-8" data-testid="card-create-goal">
            <div className="flex items-center gap-4 mb-6">
              <Target className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold text-foreground">{activeGoal ? "Update Goal" : "Create New Goal"}</h2>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="goalType" className="text-sm font-heading font-semibold">
                    Goal Type
                  </Label>
                  <Select
                    value={goalData.goalType}
                    onValueChange={(value) => setGoalData({ ...goalData, goalType: value as GoalType })}
                  >
                    <SelectTrigger className="mt-2" data-testid="select-goal-type">
                      <SelectValue placeholder="Select goal type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight_loss">🧡 Weight Loss</SelectItem>
                      <SelectItem value="weight_gain">💙 Weight Gain</SelectItem>
                      <SelectItem value="stay_healthy">🩵 Stay Healthy</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1 font-body">Choose your fitness objective</p>
                </div>

                <div>
                  <Label htmlFor="dietType" className="text-sm font-heading font-semibold">
                    Diet Type
                  </Label>
                  <Select
                    value={goalData.dietType}
                    onValueChange={(value) => setGoalData({ ...goalData, dietType: value as DietType })}
                  >
                    <SelectTrigger className="mt-2" data-testid="select-diet-type">
                      <SelectValue placeholder="Select diet type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="veg">🥗 Vegetarian</SelectItem>
                      <SelectItem value="non_veg">🍗 Non-Vegetarian</SelectItem>
                      <SelectItem value="vegan">🌱 Vegan</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1 font-body">Your dietary preference</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="targetWeight" className="text-sm font-heading font-semibold">
                    Target Weight (kg)
                  </Label>
                  <Input
                    id="targetWeight"
                    type="number"
                    data-testid="input-target-weight"
                    value={goalData.targetWeight}
                    onChange={(e) => setGoalData({ ...goalData, targetWeight: e.target.value })}
                    className="mt-2"
                    placeholder="65"
                  />
                  <p className="text-xs text-muted-foreground mt-1 font-body">
                    Can differ by 5-10kg from current: {user.currentWeight || user.weight}kg
                  </p>
                </div>

                <div>
                  <Label htmlFor="duration" className="text-sm font-heading font-semibold">
                    Duration (days)
                  </Label>
                  <Input
                    id="duration"
                    type="number"
                    data-testid="input-duration"
                    value={goalData.duration}
                    onChange={(e) => setGoalData({ ...goalData, duration: e.target.value })}
                    className="mt-2"
                    placeholder="30"
                  />
                  <p className="text-xs text-muted-foreground mt-1 font-body">Recommended: 7-365 days</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <Button
                  onClick={handleCreateGoal}
                  className="w-full md:w-auto"
                  disabled={createGoalMutation.isPending}
                  data-testid="button-create-goal"
                >
                  <Target className="w-4 h-4 mr-2" />
                  {createGoalMutation.isPending ? "Creating..." : activeGoal ? "Update Goal" : "Create Goal"}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Profile;
