import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";
import { Utensils, Calculator, Target, TrendingUp, Award, Calendar } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Utensils,
      title: "Meal Tracking",
      description: "Easily log your meals with simple text input. No need to search through complex databases.",
    },
    {
      icon: Calculator,
      title: "Calorie Calculator",
      description: "Automatically calculate calories from your meal descriptions with smart AI-powered analysis.",
    },
    {
      icon: Target,
      title: "Adaptive Goals",
      description: "Your goals adjust based on your progress and eating patterns for sustainable results.",
    },
    {
      icon: TrendingUp,
      title: "Behavioral Insights",
      description: "Understand your eating habits with detailed analytics and personalized recommendations.",
    },
    {
      icon: Award,
      title: "Progress Badges",
      description: "Earn badges and achievements for hitting milestones and maintaining consistency.",
    },
    {
      icon: Calendar,
      title: "Weekly Summary",
      description: "Get comprehensive weekly reports showing your progress, trends, and improvements.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Powerful Features
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto font-body animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Everything you need to track, understand, and improve your nutrition habits
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6 animate-fade-in-up">
              Built for Simplicity and Results
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              We believe that tracking your nutrition shouldn't be complicated. That's why Calorie Fit 
              combines powerful features with an intuitive interface. Whether you're a beginner just 
              starting your health journey or an experienced fitness enthusiast, our platform adapts 
              to your needs and helps you build sustainable habits.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-5xl font-heading font-bold text-primary mb-2">3sec</div>
                <p className="text-muted-foreground font-body">Average log time</p>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-5xl font-heading font-bold text-secondary mb-2">95%</div>
                <p className="text-muted-foreground font-body">Accuracy rate</p>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="text-5xl font-heading font-bold text-accent mb-2">24/7</div>
                <p className="text-muted-foreground font-body">Available tracking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
