import mobileApp from "@/assets/mobile-app.png";
import mobileApp2 from "@/assets/mobile-app-2.png";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const MobileAppShowcase = () => {
  const { toast } = useToast();
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [mobileApp, mobileApp2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleComingSoon = (platform: string) => {
    toast({
      title: "Coming Soon",
      description: `${platform} version will be available soon!`,
    });
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold">Trade Anywhere with Our Mobile App</h2>
            <p className="text-xl text-muted-foreground">
              Control your trading robots, monitor performance, and manage your EAs directly from your mobile device.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Real-Time Robot Control</h3>
                  <p className="text-muted-foreground text-sm">Start, stop, and manage your trading robots on the go</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Add New Robots Instantly</h3>
                  <p className="text-muted-foreground text-sm">Simply enter your license key to activate new EAs</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Live Trading Status</h3>
                  <p className="text-muted-foreground text-sm">Monitor your active strategies and performance metrics</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button 
                size="lg" 
                className="flex-1"
                onClick={() => handleComingSoon("Android")}
              >
                Download for Android
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="flex-1"
                onClick={() => handleComingSoon("iOS")}
              >
                Download for iOS
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              {/* Phone mockup frame */}
              <div className="relative rounded-[3rem] border-[14px] border-gray-900 bg-gray-900 shadow-2xl overflow-hidden w-[320px]">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-10"></div>
                <div className="relative w-full h-auto overflow-hidden">
                  {images.map((img, index) => (
                    <img 
                      key={index}
                      src={img} 
                      alt={`EA NEXUS Mobile App - Screen ${index + 1}`}
                      className={`w-full h-auto transition-all duration-700 ease-in-out absolute top-0 left-0 ${
                        index === currentSlide 
                          ? 'opacity-100 translate-x-0' 
                          : index < currentSlide 
                          ? 'opacity-0 -translate-x-full' 
                          : 'opacity-0 translate-x-full'
                      }`}
                    />
                  ))}
                  {/* Spacer to maintain height */}
                  <img src={images[0]} alt="" className="w-full h-auto invisible" />
                </div>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 -z-10 bg-primary/20 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppShowcase;
