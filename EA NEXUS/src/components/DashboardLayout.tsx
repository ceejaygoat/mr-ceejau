import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Settings, Key, RotateCcw, BarChart3, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();
  
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Settings, label: "Manage EAs", path: "/manage-eas" },
    { icon: Key, label: "Buy keys", path: "/buy-keys" },
    { icon: RotateCcw, label: "Re-Activate Key", path: "/reactivate" },
    { icon: BarChart3, label: "Key Stats", path: "/stats" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-portal-bg dark">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-60 min-h-screen bg-portal-card border-r border-portal-border fixed left-0 top-0">
          <div className="p-6 border-b border-portal-border">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img src={logo} alt="EA NEXUS" className="h-10 w-10" />
              <span className="text-lg font-bold text-foreground">EA NEXUS</span>
            </Link>
          </div>
          
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-secondary text-foreground font-medium"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors mt-4">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-60 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
