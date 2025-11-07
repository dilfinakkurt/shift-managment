import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold gradient-text">ModernWeb</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Özellikler
            </a>
            <a href="#about" className="text-foreground/80 hover:text-foreground transition-colors">
              Hakkımızda
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-foreground transition-colors">
              İletişim
            </a>
            <Button className="bg-gradient-primary text-primary-foreground shadow-glow">
              Başlayın
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-border/40">
            <a
              href="#features"
              className="block py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Özellikler
            </a>
            <a
              href="#about"
              className="block py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Hakkımızda
            </a>
            <a
              href="#contact"
              className="block py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              İletişim
            </a>
            <Button className="w-full bg-gradient-primary text-primary-foreground">
              Başlayın
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
