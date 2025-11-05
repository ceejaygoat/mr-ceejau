import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src={logo} alt="EA NEXUS" className="h-10 w-10" />
          <span className="text-xl font-bold">EA NEXUS</span>
        </Link>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <a href="https://www.profit-bot-take.shop/licensing-login" target="_blank" rel="noopener noreferrer">
              Sign In
            </a>
          </Button>
          <Button asChild>
            <a href="https://www.profit-bot-take.shop/licensing-login" target="_blank" rel="noopener noreferrer">
              Sign Up
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
