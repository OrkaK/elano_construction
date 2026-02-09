import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">E</span>
              </div>
              <div>
                <h3 className="text-background font-bold text-lg leading-tight">
                  ELANO CONSTRUCTION
                </h3>
                <p className="text-background/60 text-xs tracking-widest">LLC</p>
              </div>
            </div>
            <p className="text-background/70 leading-relaxed">
              Building excellence since 2005. Your trusted partner for commercial 
              and residential construction projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-background font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#projects" className="text-background/70 hover:text-primary transition-colors">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#services" className="text-background/70 hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/70 hover:text-primary transition-colors">
                  Contact CEO
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-background font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-background/70">Commercial Construction</li>
              <li className="text-background/70">Residential Building</li>
              <li className="text-background/70">Project Management</li>
              <li className="text-background/70">Renovations</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-background font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+15551234567" className="text-background/70 hover:text-primary transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:info@elanoconstruction.com" className="text-background/70 hover:text-primary transition-colors">
                  info@elanoconstruction.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/70">
                  1234 Construction Ave<br />
                  Houston, TX 77001
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2025 Elano Construction LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-background/50 hover:text-primary text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/50 hover:text-primary text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
