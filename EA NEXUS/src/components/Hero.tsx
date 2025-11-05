import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Rocket, TrendingUp, Shield } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 text-accent text-sm font-medium">
            🚀 Professional EA Management Platform
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Powerful Trading EAs
            <br />
            <span className="text-primary">Force Your Success</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage your Expert Advisors, track licenses, and optimize your trading performance with our professional cloud-hosted platform.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 animate-fade-in">
              <Rocket className="h-10 w-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Cloud Hosted</h3>
              <p className="text-muted-foreground text-sm">Your EAs run 24/7 on our reliable cloud infrastructure</p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <TrendingUp className="h-10 w-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Real-Time Tracking</h3>
              <p className="text-muted-foreground text-sm">Monitor your trading performance with live statistics</p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Shield className="h-10 w-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Secure Licenses</h3>
              <p className="text-muted-foreground text-sm">Advanced license management and key protection</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
