import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-24 pb-8 border-t-8 border-primary">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-background/20 mb-16">
          {/* Company Info */}
          <div className="p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-background/20">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary border-2 border-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-black text-2xl">E</span>
              </div>
              <div>
                <h3 className="text-background font-heading font-black text-lg leading-none uppercase">
                  ELANO
                  <br />CONSTRUCTION
                </h3>
              </div>
            </div>
            <p className="text-background/70 font-mono text-sm leading-relaxed uppercase">
              &gt; SERVING NEW JERSEY SINCE 2005.<br/>
              &gt; RELIABLE COMMERCIAL AND RESIDENTIAL CONSTRUCTION.
            </p>
          </div>

          {/* Quick Links */}
          <div className="p-8 border-b-2 md:border-b-0 md:border-r-2 border-background/20">
            <h4 className="text-background font-mono font-bold text-xs tracking-widest uppercase mb-8">Directory</h4>
            <ul className="space-y-4 font-heading font-bold text-lg uppercase">
              <li>
                <a href="#projects" className="text-background hover:text-primary transition-colors">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#services" className="text-background hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background hover:text-primary transition-colors">
                  Contact Me
                </a>
              </li>
              <li>
                <a href="#" className="text-background hover:text-primary transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-background/20">
            <h4 className="text-background font-mono font-bold text-xs tracking-widest uppercase mb-8">Capabilities</h4>
            <ul className="space-y-4 font-mono text-sm text-background/70 uppercase">
              <li>Commercial Construction</li>
              <li>Residential Building</li>
              <li>Project Management</li>
              <li>Renovations</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="p-8">
            <h4 className="text-background font-mono font-bold text-xs tracking-widest uppercase mb-8">Comm Link</h4>
            <ul className="space-y-6">
              <li>
                <a href="tel:+12012387523" className="group flex items-start gap-4">
                  <div className="w-10 h-10 bg-background/10 border border-background/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                     <Phone className="w-4 h-4 text-background" />
                  </div>
                  <div>
                     <span className="block font-mono text-[10px] tracking-widest uppercase text-background/50 mb-1">Phone</span>
                     <span className="text-background font-heading font-bold text-lg group-hover:text-primary transition-colors">(201) 238-7523</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:ceo@elanoconstruction.com" className="group flex items-start gap-4">
                  <div className="w-10 h-10 bg-background/10 border border-background/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                     <Mail className="w-4 h-4 text-background" />
                  </div>
                  <div>
                     <span className="block font-mono text-[10px] tracking-widest uppercase text-background/50 mb-1">Email</span>
                     <span className="text-background font-heading font-bold text-lg group-hover:text-primary transition-colors break-all">ceo@elanoconstruction.com</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-xs uppercase tracking-widest text-background/50">
          <p>
            © {new Date().getFullYear()} Elano Construction LLC. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
