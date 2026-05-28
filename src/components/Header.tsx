import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-secondary/80 backdrop-blur-md border-b border-white/10 shadow-lg py-3' : 'bg-secondary py-4'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center">
              <img src="/favicon.png" alt="Elano Construction Logo" className="w-14 h-14 object-contain" />
            </div>
            <div>
              <h1 className="text-secondary-foreground font-heading font-black text-xl md:text-2xl uppercase tracking-tight leading-none">
                ELANO CONSTRUCTION
              </h1>
              <p className="text-steel font-mono text-xs uppercase mt-1 font-bold">LLC</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-[40px]">
            <a href="#projects" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#services" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Services
            </a>
            <a href="#contact" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Contact
            </a>
            <a
              href="tel:+12012387523"
              className="text-primary font-mono text-base"
            >
              (201) 238-7523
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-secondary-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-6 pb-6 flex flex-col gap-6 border-t border-white/10 pt-6">
            <a href="#projects" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#services" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Services
            </a>
            <a href="#contact" className="text-secondary-foreground font-sans font-medium hover:text-primary transition-colors">
              Contact
            </a>
            <a
              href="tel:+12012387523"
              className="text-primary font-mono text-base"
            >
              (201) 238-7523
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
