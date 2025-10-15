import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface BadgeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "primary" | "secondary" | "accent";
  delay?: number;
}

const BadgeCard = ({ icon: Icon, title, description, color, delay = 0 }: BadgeCardProps) => {
  const colorStyles = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    accent: "bg-accent text-accent-foreground",
  };

  return (
    <Card 
      className="hover-lift bg-card border-border shadow-soft animate-scale-in"
      style={{ animationDelay: `${delay}s` }}
    >
      <CardContent className="p-8 flex flex-col items-center text-center">
        <div className={`w-20 h-20 ${colorStyles[color]} rounded-full flex items-center justify-center mb-4 shadow-large`}>
          <Icon className="h-10 w-10" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground font-body">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default BadgeCard;
