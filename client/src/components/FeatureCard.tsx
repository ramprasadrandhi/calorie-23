import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) => {
  return (
    <Card 
      className="hover-lift bg-card border-border shadow-soft animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <CardContent className="p-6">
        <div className="w-14 h-14 bg-gradient-hero rounded-2xl flex items-center justify-center mb-4 shadow-medium">
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground font-body leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
