import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import LicensingShowcase from "@/components/LicensingShowcase";
import MobileAppShowcase from "@/components/MobileAppShowcase";
import VIPAdvert from "@/components/VIPAdvert";
import ChatBot from "@/components/ChatBot";
import logo from "@/assets/logo.png";
import { Instagram } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <LicensingShowcase />
      <VIPAdvert />
      <MobileAppShowcase />
      <ChatBot />
      
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Force Your Success?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of traders using EA NEXUS for professional automated trading
          </p>
        </div>
      </section>

      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="EA NEXUS" className="h-12 w-12" />
              <span className="text-2xl font-bold">EA NEXUS</span>
            </div>
            
            <p className="text-center text-muted-foreground max-w-2xl">
              First cloud-hosted mobile EA platform. No PC required - we host your bots for you.
            </p>

            <a 
              href="https://www.instagram.com/eanexus_official"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Instagram className="h-5 w-5" />
              <span>@eanexus_official</span>
            </a>

            <p className="text-muted-foreground text-sm">
              &copy; 2025 EA NEXUS. Professional EA Management Platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
