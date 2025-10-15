import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Eye, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const team = [
    {
      name: "Chethan Reddy K",
      role: "Co-Founder & Product Lead",
      initials: "CR",
      color: "bg-primary",
    },
    {
      name: "Ram Prasad R",
      role: "Co-Founder & Tech Lead",
      initials: "RP",
      color: "bg-accent",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up">
            About Calorie Fit
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto font-body animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            We're on a mission to make fitness tracking simple, accessible, and rewarding for everyone
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="hover-lift shadow-medium animate-fade-in-up">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mb-6 shadow-medium">
                  <Target className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground font-body leading-relaxed">
                  To make fitness simple, trackable, and rewarding for everyone. We believe that 
                  building healthy habits shouldn't be complicated or overwhelming. Our goal is to 
                  provide a straightforward, motivating platform that helps people take control of 
                  their nutrition and wellness journey.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift shadow-medium animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-2xl flex items-center justify-center mb-6 shadow-medium">
                  <Eye className="h-8 w-8 text-accent-foreground" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground font-body leading-relaxed">
                  To help people build healthy habits that last. We envision a world where everyone 
                  has the tools and motivation they need to live healthier, happier lives. Through 
                  smart technology and behavioral science, we're creating a future where wellness 
                  is achievable for all.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-8 text-center animate-fade-in-up">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Calorie Fit was born from a simple observation: most fitness tracking apps are too 
                complicated. People want to be healthy, but they don't want to spend hours navigating 
                complex interfaces or entering endless data points.
              </p>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                We started with a question: What if tracking your nutrition could be as simple as 
                sending a text message? What if your app celebrated your wins and motivated you to 
                keep going? What if healthy habits felt rewarding instead of restrictive?
              </p>
              <p className="text-lg text-muted-foreground font-body leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                Today, Calorie Fit helps thousands of people build sustainable healthy habits. We're 
                proud to be part of their journey, and we're committed to continuously improving our 
                platform to serve them better.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-2xl mb-4 animate-scale-in">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-4 animate-fade-in-up">
                Meet Our Team
              </h2>
              <p className="text-lg text-muted-foreground font-body animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                The passionate individuals behind Calorie Fit
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <Card 
                  key={index} 
                  className="hover-lift shadow-medium animate-scale-in"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <CardContent className="p-8 text-center">
                    <div className={`w-24 h-24 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-large`}>
                      <span className="text-3xl font-heading font-bold text-white">
                        {member.initials}
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                      {member.name}
                    </h3>
                    <p className="text-muted-foreground font-body">
                      {member.role}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-12 text-center animate-fade-in-up">
              Our Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Simplicity",
                  description: "We believe the best solutions are the simplest ones. No complexity, no confusion.",
                },
                {
                  title: "Motivation",
                  description: "Every feature is designed to encourage and celebrate your progress.",
                },
                {
                  title: "Results",
                  description: "We're committed to helping you achieve real, lasting change in your life.",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
