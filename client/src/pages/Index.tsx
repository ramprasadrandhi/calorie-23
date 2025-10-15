import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Utensils, TrendingUp, Target, Award, BarChart3, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Key Highlights Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Why Choose Calorie Fit?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-body">
              Everything you need to build lasting healthy habits in one simple platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Utensils}
              title="Smart Meal Tracking"
              description="Enter your food in text and track calories instantly. Simple, fast, and accurate."
              delay={0}
            />
            <FeatureCard
              icon={TrendingUp}
              title="Behavioral Learning"
              description="Get insights based on your eating and activity patterns to improve your habits."
              delay={0.1}
            />
            <FeatureCard
              icon={Award}
              title="Badges & Rewards"
              description="Stay motivated with weekly streaks and achievement badges for consistency."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Progress Preview Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Track Your Progress Visually
              </h2>
              <p className="text-xl text-muted-foreground font-body">
                See your journey come to life with beautiful, motivating progress indicators
              </p>
            </div>

            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-large animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Daily Calorie Goal</span>
                    <span className="text-primary font-heading font-bold">1,450 / 2,000 cal</span>
                  </div>
                  <Progress value={72.5} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Weekly Consistency</span>
                    <span className="text-secondary font-heading font-bold">5 / 7 days</span>
                  </div>
                  <Progress value={71.4} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-semibold text-foreground">Monthly Target</span>
                    <span className="text-accent font-heading font-bold">18 / 30 days</span>
                  </div>
                  <Progress value={60} className="h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              What Users Say
            </h2>
            <p className="text-xl text-muted-foreground font-body">
              Real stories from people building healthier lives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "The simplicity is what hooked me. No complex menus, just track and go. Lost 15 pounds in 3 months!",
                author: "Sarah M.",
                role: "Fitness Enthusiast",
                delay: 0,
              },
              {
                quote: "The badges keep me motivated every single day. It's like a game where I'm the winner!",
                author: "Michael K.",
                role: "Busy Professional",
                delay: 0.1,
              },
              {
                quote: "Finally, a calorie tracker that doesn't overwhelm me. Perfect for beginners like me.",
                author: "Emma L.",
                role: "Health Journey Starter",
                delay: 0.2,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 shadow-soft hover-lift animate-fade-in-up"
                style={{ animationDelay: `${testimonial.delay}s` }}
              >
                <p className="text-muted-foreground font-body italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-heading font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground font-body">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Start Your Healthy Journey Today
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 font-body">
              Join thousands of people building consistent, healthy habits with Calorie Fit
            </p>
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-background text-primary hover:bg-background/90 font-semibold text-lg px-10 py-7 rounded-2xl shadow-large"
              >
                Join Calorie Fit →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
