import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ManageEAs = () => {
  const eas = [
    { id: 1, name: "Scalper Pro EA", status: "Active", version: "2.5.1" },
    { id: 2, name: "Trend Master EA", status: "Active", version: "1.8.3" },
    { id: 3, name: "Grid Trading EA", status: "Inactive", version: "3.2.0" },
    { id: 4, name: "Martingale EA", status: "Active", version: "1.5.7" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Manage EAs</h1>
          <p className="text-muted-foreground">Configure and manage your Expert Advisors</p>
        </div>

        <div className="grid gap-4">
          {eas.map((ea) => (
            <Card key={ea.id} className="bg-card border-portal-border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{ea.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Version {ea.version}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      ea.status === "Active" 
                        ? "bg-success/20 text-success" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {ea.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Configure</Button>
                  <Button size="sm">View Stats</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManageEAs;
