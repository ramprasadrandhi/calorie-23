import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Search, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { CalorieAnalysisResult, NutritionixFood, MealType } from "@/../../shared/schema";

interface AddMealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddMealDialog({ open, onOpenChange }: AddMealDialogProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<NutritionixFood[]>([]);
  const [mealType, setMealType] = useState<MealType>("breakfast");
  const { toast } = useToast();

  const addMealMutation = useMutation({
    mutationFn: async (data: { mealType: MealType; foods: NutritionixFood[] }) => {
      return apiRequest('/api/meals', {
        method: 'POST',
        body: JSON.stringify({
          mealType: data.mealType,
          foods: data.foods,
          date: new Date().toISOString().split('T')[0],
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/meals/today'] });
      queryClient.invalidateQueries({ queryKey: ['/api/progress/today'] });
      toast({
        title: "Meal Added!",
        description: `Your ${mealType} has been logged successfully.`,
      });
      handleClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add meal",
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = async () => {
    if (!query.trim()) {
      toast({
        title: "Error",
        description: "Please enter a food item to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/analyze-calories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to analyze food");
      }

      const data: CalorieAnalysisResult = await response.json();
      setResults(data.foods);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to analyze food",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setQuery("");
    setResults([]);
    setMealType("breakfast");
    onOpenChange(false);
  };

  const handleAddToDay = () => {
    if (results.length === 0) {
      toast({
        title: "No Food Items",
        description: "Please analyze food first before adding to your day",
        variant: "destructive",
      });
      return;
    }

    addMealMutation.mutate({ mealType, foods: results });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="dialog-add-meal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading">Add Meal to Today</DialogTitle>
          <DialogDescription className="font-body">
            Select meal type, enter what you ate, and add to today's calories
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Meal Type</label>
              <Select value={mealType} onValueChange={(value) => setMealType(value as MealType)}>
                <SelectTrigger className="w-full h-12" data-testid="select-meal-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">🍳 Breakfast</SelectItem>
                  <SelectItem value="lunch">🥗 Lunch</SelectItem>
                  <SelectItem value="snacks">🍿 Snacks</SelectItem>
                  <SelectItem value="dinner">🍽️ Dinner</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">What did you eat?</label>
              <div className="flex gap-2">
                <Input
                  data-testid="input-food-query"
                  placeholder="e.g., 2 eggs and toast, chicken salad..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                  className="flex-1 font-body text-base h-12"
                />
                <Button 
                  data-testid="button-analyze"
                  onClick={handleAnalyze} 
                  disabled={isLoading}
                  className="gap-2 px-6"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Analyze
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {results.length > 0 && (
            <>
              <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-2">Total Calories</p>
                    <p className="text-4xl font-heading font-bold text-primary" data-testid="text-total-calories">
                      {Math.round(results.reduce((sum, food) => sum + food.nf_calories, 0))}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">kcal</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-2">Protein</p>
                    <p className="text-3xl font-heading font-bold text-secondary">
                      {Math.round(results.reduce((sum, food) => sum + food.nf_protein, 0))}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">grams</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-2">Carbs</p>
                    <p className="text-3xl font-heading font-bold text-accent">
                      {Math.round(results.reduce((sum, food) => sum + food.nf_total_carbohydrate, 0))}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">grams</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body mb-2">Fat</p>
                    <p className="text-3xl font-heading font-bold text-destructive">
                      {Math.round(results.reduce((sum, food) => sum + food.nf_total_fat, 0))}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">grams</p>
                  </div>
                </div>
              </Card>

              <Button 
                onClick={handleAddToDay}
                disabled={addMealMutation.isPending}
                className="gap-2 w-full"
                size="lg"
                data-testid="button-add-to-today"
              >
                <Plus className="w-5 h-5" />
                {addMealMutation.isPending ? "Adding to Today's Calories..." : "Add to Today's Calories"}
              </Button>

              <div className="space-y-4">
                <h3 className="font-heading font-semibold text-lg">Food Details</h3>
                {results.map((food, index) => (
                  <Card key={index} className="p-4" data-testid={`card-food-${index}`}>
                    <div className="flex gap-4">
                      {food.photo?.thumb && (
                        <img 
                          src={food.photo.thumb} 
                          alt={food.food_name}
                          className="w-20 h-20 rounded-lg object-cover"
                          data-testid={`img-food-${index}`}
                        />
                      )}
                      <div className="flex-1">
                        <h4 className="font-heading font-semibold capitalize mb-1" data-testid={`text-food-name-${index}`}>
                          {food.food_name}
                        </h4>
                        <p className="text-sm text-muted-foreground font-body mb-2">
                          {food.serving_qty} {food.serving_unit} ({food.serving_weight_grams}g)
                        </p>
                        
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div>
                            <p className="text-xs text-muted-foreground">Cal</p>
                            <p className="font-semibold text-primary">{Math.round(food.nf_calories)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Pro</p>
                            <p className="font-semibold text-secondary">{Math.round(food.nf_protein)}g</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Carb</p>
                            <p className="font-semibold text-accent">{Math.round(food.nf_total_carbohydrate)}g</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Fat</p>
                            <p className="font-semibold text-destructive">{Math.round(food.nf_total_fat)}g</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
