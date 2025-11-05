import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">EA NEXUS PORTAL</h1>
          <p className="text-muted-foreground">Manage EAs, buy and track license keys.</p>
        </div>

        {/* Status Alert */}
        <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
          <p className="text-foreground text-sm">
            All systems are running smoothly! You have <strong>9 active licences</strong>. Your Mentor id is <strong>M-3268-6395</strong>
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card border-portal-border p-6">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Licences</h3>
            <p className="text-4xl font-bold text-foreground">11</p>
          </Card>

          <Card className="bg-card border-portal-border p-6">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Maximum Licences</h3>
            <p className="text-4xl font-bold text-foreground">10</p>
          </Card>

          <Card className="bg-card border-portal-border p-6">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Total EAs</h3>
            <p className="text-4xl font-bold text-foreground">4</p>
          </Card>
        </div>

        {/* Licences Section */}
        <Card className="bg-card border-portal-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Licences</h2>
            <Button>Buy Keys</Button>
          </div>
          <p className="text-muted-foreground">You can buy license keys.</p>
        </Card>

        {/* Logout Button */}
        <div className="flex justify-end">
          <Button variant="outline">Logout</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
