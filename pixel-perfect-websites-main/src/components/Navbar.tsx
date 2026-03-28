import { Hand, Palette, ShoppingBag } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-primary px-6 py-4 flex items-center justify-between">
      <div className="font-display text-2xl font-bold italic text-primary-foreground">
        Red Melon
      </div>
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-primary-foreground font-body text-sm font-medium hover:opacity-80 transition-opacity">About Us</a>
        <a href="#" className="text-primary-foreground font-body text-sm font-medium hover:opacity-80 transition-opacity">Services</a>
        <a href="#" className="text-primary-foreground font-body text-sm font-medium hover:opacity-80 transition-opacity">Portfolio</a>
        <a href="#" className="text-primary-foreground font-body text-sm font-medium hover:opacity-80 transition-opacity">
          Contact <span className="text-xs">▼</span>
        </a>
      </div>
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:opacity-90 transition-opacity">
          <Hand className="w-4 h-4" />
        </button>
        <button className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:opacity-90 transition-opacity">
          <Palette className="w-4 h-4" />
        </button>
        <button className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:opacity-90 transition-opacity">
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
