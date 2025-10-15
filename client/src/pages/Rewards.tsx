import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BadgeCard from "@/components/BadgeCard";
import { Trophy, Flame, Star, Zap, Medal, Crown } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Rewards = () => {
  const badges = [
    {
      icon: Flame,
      title: "7-Day Streak",
      description: "Log your meals for 7 consecutive days",
      color: "secondary" as const,
    },
    {
      icon: Trophy,
      title: "30-Day Champion",
      description: "Maintain consistency for a full month",
      color: "primary" as const,
    },
    {
      icon: Star,
      title: "Mindful Eater",
      description: "Stay within your calorie goals for 14 days",
      color: "accent" as const,
    },
    {
      icon: Zap,
      title: "Quick Logger",
      description: "Log 100 meals on Calorie Fit",
      color: "secondary" as const,
    },
    {
      icon: Medal,
      title: "Goal Crusher",
      description: "Hit your weekly targets 4 weeks in a row",
      color: "primary" as const,
    },
    {
      icon: Crown,
      title: "Fitness Royalty",
      description: "Complete 6 months of consistent tracking",
      color: "accent" as const,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Consistency Pays Off
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto font-body animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Earn badges, build streaks, and celebrate every milestone on your fitness journey
          </p>
        </div>
      </section>

      {/* Current Progress Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-12 text-center animate-fade-in-up">
              Your Progress
            </h2>
            
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-large mb-8 animate-scale-in">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-hero rounded-full mb-4 shadow-large">
                  <Flame className="h-16 w-16 text-primary-foreground" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-foreground mb-2">5 Day Streak!</h3>
                <p className="text-muted-foreground font-body">Keep it up! You're almost at your 7-day badge.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Days Logged This Week</span>
                    <span className="text-primary font-heading font-bold">5 / 7</span>
                  </div>
                  <Progress value={71.4} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Total Meals Logged</span>
                    <span className="text-secondary font-heading font-bold">87 / 100</span>
                  </div>
                  <Progress value={87} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Goals Met This Month</span>
                    <span className="text-accent font-heading font-bold">12 / 30</span>
                  </div>
                  <Progress value={40} className="h-3" />
                </div>
              </div>
            </div>

            <div className="text-center bg-muted rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-lg font-body text-muted-foreground italic">
                "Small steps every day make big changes."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Badges Grid */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-heading font-bold text-foreground mb-12 text-center animate-fade-in-up">
            Achievement Badges
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {badges.map((badge, index) => (
              <BadgeCard
                key={index}
                icon={badge.icon}
                title={badge.title}
                description={badge.description}
                color={badge.color}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6 animate-fade-in-up">
              Every Badge Tells Your Story
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Each badge you earn represents your dedication and commitment to a healthier lifestyle. 
              They're not just icons – they're proof of your progress, motivation for your journey, 
              and celebrations of your wins. Keep tracking, keep growing, and watch your collection grow!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rewards;
