import { Check } from "lucide-react";

const Features = () => {
  const features = [
    "Works with ANY MT4/MT5 broker",
    "10,000+ brokers supported globally",
    "Cloud-hosted - no PC required",
    "Complete trade control from mobile",
    "Real-time position tracking",
    "Advanced license management",
    "Detailed trading logs",
    "24/7 automated trading"
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
          <p className="text-xl text-muted-foreground">
            Professional EA management platform with all the features you need
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-background border border-border">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Check className="h-4 w-4 text-primary" />
              </div>
              <span className="font-medium">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
