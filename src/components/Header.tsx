import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">E</span>
            </div>
            <div>
              <h1 className="text-primary-foreground font-bold text-lg leading-tight">
                ELANO CONSTRUCTION
              </h1>
              <p className="text-muted-foreground text-xs tracking-widest">LLC</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#projects" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#services" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Services
            </a>
            <a href="#contact" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Contact
            </a>
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-sm hover:bg-primary/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (555) 123-4567
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#projects" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#services" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Services
            </a>
            <a href="#contact" className="text-primary-foreground/80 hover:text-primary transition-colors">
              Contact
            </a>
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-sm w-fit"
            >
              <Phone className="w-4 h-4" />
              (555) 123-4567
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
