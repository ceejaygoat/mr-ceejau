import vipAdmin from "@/assets/vip-admin.png";
import fastApproval from "@/assets/fast-approval.png";
import { Button } from "@/components/ui/button";
import { Crown, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VIPAdvert = () => {
  const { toast } = useToast();

  const handleGetVIP = () => {
    toast({
      title: "VIP Access Coming Soon",
      description: "Premium membership with instant admin approval will be available soon!",
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Crown className="h-5 w-5" />
            <span className="font-semibold">VIP EXCLUSIVE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get Admin Approved in <span className="text-primary">Under 1 Hour</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join our VIP program and receive premium treatment with lightning-fast admin approval
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* VIP Admin Card */}
          <div className="relative group overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300">
            <div className="aspect-video overflow-hidden">
              <img 
                src={vipAdmin} 
                alt="VIP Admin Badge - Get approved within an hour"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Crown className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">VIP Admin Status</h3>
              </div>
              <p className="text-muted-foreground">
                Skip the wait and get instant access to all premium features with our VIP admin approval process
              </p>
            </div>
          </div>

          {/* Fast Approval Card */}
          <div className="relative group overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300">
            <div className="aspect-video overflow-hidden">
              <img 
                src={fastApproval} 
                alt="Fast approval within 60 minutes - VIP exclusive"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">60-Minute Approval</h3>
              </div>
              <p className="text-muted-foreground">
                Our dedicated VIP team ensures your admin approval is processed within 60 minutes
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">VIP Benefits</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Priority Support</h4>
                <p className="text-sm text-muted-foreground">24/7 dedicated support team at your service</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Instant Approval</h4>
                <p className="text-sm text-muted-foreground">Get admin access in under 60 minutes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Premium Features</h4>
                <p className="text-sm text-muted-foreground">Access to exclusive trading tools and analytics</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={handleGetVIP}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 h-auto"
          >
            <Crown className="mr-2 h-5 w-5" />
            Upgrade to VIP Access
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Limited spots available - Join the elite traders today
          </p>
        </div>
      </div>
    </section>
  );
};

export default VIPAdvert;
