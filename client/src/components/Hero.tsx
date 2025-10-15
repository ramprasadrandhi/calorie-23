import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Healthy lifestyle with fresh foods and fitness tracking"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
              Stay Fit. <br />
              <span className="gradient-text">Stay Consistent.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-body leading-relaxed">
              Track your meals, set goals, and celebrate your progress — all in one place.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-6 rounded-2xl shadow-medium hover:shadow-large transition-all"
              >
                Start Tracking
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/features">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold text-lg px-8 py-6 rounded-2xl transition-all"
              >
                <Play className="mr-2 h-5 w-5" />
                Learn More
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary">10K+</div>
              <div className="text-sm md:text-base text-muted-foreground mt-1">Active Users</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-secondary">50K+</div>
              <div className="text-sm md:text-base text-muted-foreground mt-1">Meals Tracked</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-accent">95%</div>
              <div className="text-sm md:text-base text-muted-foreground mt-1">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
