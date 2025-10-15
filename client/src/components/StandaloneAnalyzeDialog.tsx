import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { CalorieAnalysisResult, NutritionixFood } from "@/../../shared/schema";

interface StandaloneAnalyzeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StandaloneAnalyzeDialog({ open, onOpenChange }: StandaloneAnalyzeDialogProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<NutritionixFood[]>([]);
  const { toast } = useToast();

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
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="dialog-standalone-analyze">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading">Analyze Nutrition</DialogTitle>
          <DialogDescription className="font-body">
            Enter any food or meal description to get detailed nutritional information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <div className="flex gap-2">
              <Input
                data-testid="input-analyze-query"
                placeholder="e.g., 2 eggs and toast, chicken salad, coffee with milk..."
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

              <div className="space-y-4">
                <h3 className="font-heading font-semibold text-lg">Detailed Breakdown</h3>
                {results.map((food, index) => (
                  <Card key={index} className="p-4" data-testid={`card-food-${index}`}>
                    <div className="flex gap-4">
                      {food.photo?.thumb && (
                        <img 
                          src={food.photo.thumb} 
                          alt={food.food_name}
                          className="w-24 h-24 rounded-lg object-cover"
                          data-testid={`img-food-${index}`}
                        />
                      )}
                      <div className="flex-1">
                        <h4 className="font-heading font-semibold text-lg capitalize mb-2" data-testid={`text-food-name-${index}`}>
                          {food.food_name}
                        </h4>
                        <p className="text-sm text-muted-foreground font-body mb-3">
                          {food.serving_qty} {food.serving_unit} ({food.serving_weight_grams}g)
                        </p>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="bg-primary/10 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground font-body">Calories</p>
                            <p className="text-xl font-heading font-bold text-primary" data-testid={`text-calories-${index}`}>
                              {Math.round(food.nf_calories)}
                            </p>
                          </div>
                          <div className="bg-secondary/10 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground font-body">Protein</p>
                            <p className="text-xl font-heading font-bold text-secondary" data-testid={`text-protein-${index}`}>
                              {Math.round(food.nf_protein)}g
                            </p>
                          </div>
                          <div className="bg-accent/10 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground font-body">Carbs</p>
                            <p className="text-xl font-heading font-bold text-accent" data-testid={`text-carbs-${index}`}>
                              {Math.round(food.nf_total_carbohydrate)}g
                            </p>
                          </div>
                          <div className="bg-destructive/10 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground font-body">Fat</p>
                            <p className="text-xl font-heading font-bold text-destructive" data-testid={`text-fat-${index}`}>
                              {Math.round(food.nf_total_fat)}g
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-body">
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span className="text-muted-foreground">Fiber:</span>
                            <span className="font-semibold">{Math.round(food.nf_dietary_fiber)}g</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span className="text-muted-foreground">Sugar:</span>
                            <span className="font-semibold">{Math.round(food.nf_sugars)}g</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span className="text-muted-foreground">Sodium:</span>
                            <span className="font-semibold">{Math.round(food.nf_sodium)}mg</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span className="text-muted-foreground">Cholesterol:</span>
                            <span className="font-semibold">{Math.round(food.nf_cholesterol)}mg</span>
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
