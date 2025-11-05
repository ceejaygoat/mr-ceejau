import dashboardPreview from "@/assets/dashboard-preview.png";

const LicensingShowcase = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Professional License Management</h2>
          <p className="text-2xl font-semibold text-foreground mb-3">
            Distribute Keys to Your Clients
          </p>
          <p className="text-lg text-muted-foreground">
            Here you create license keys for your clients to access your mobile EAs.
          </p>
        </div>
        
        <div className="rounded-2xl overflow-hidden border border-border shadow-2xl">
          <img 
            src={dashboardPreview} 
            alt="EA NEXUS Portal Dashboard - License Management System"
            className="w-full h-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">Generate License Keys</div>
            <p className="text-muted-foreground">Create and distribute license keys for your clients</p>
          </div>
          
          <div className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">Control Client Access</div>
            <p className="text-muted-foreground">Manage who can access your mobile EAs</p>
          </div>
          
          <div className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">Track Usage</div>
            <p className="text-muted-foreground">Monitor license usage and client activity</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LicensingShowcase;
