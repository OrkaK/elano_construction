import { Mail, Phone, MapPin, X } from "lucide-react";
import { useState } from "react";

const ContactCEO = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 [perspective:2000px]">
        <div 
          className={`relative transition-all duration-700 [transform-style:preserve-3d] ${isRevealed ? '[transform:rotateY(180deg)]' : ''}`}
        >
          {/* Front Face: The "Need a Quote" button/card */}
          <div 
            className={`absolute inset-0 w-full h-full [backface-visibility:hidden] ${isRevealed ? 'pointer-events-none' : ''}`}
          >
            <div 
              onClick={() => setIsRevealed(true)}
              className="w-full h-full border border-border bg-secondary flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/95 transition-all duration-300 group shadow-sm"
            >
              <div className="w-[3px] h-[60px] bg-primary mb-8 transition-transform duration-300 group-hover:scale-y-125"></div>
              <h2 className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight leading-[1] mb-10 transition-transform duration-300 group-hover:scale-105">
                Need a Quote?
              </h2>
              <button className="bg-primary text-primary-foreground px-12 py-5 font-sans font-bold uppercase tracking-[0.2em] text-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                Click to Reveal
              </button>
            </div>
          </div>

          {/* Back Face: The actual contact details */}
          <div className="w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="grid lg:grid-cols-2 gap-0 border border-border bg-white shadow-sm relative">
              
              {/* Close Button to flip back */}
              <button 
                onClick={() => setIsRevealed(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-muted-foreground hover:text-primary transition-colors z-20 bg-white/80 backdrop-blur-sm rounded-full"
                aria-label="Close quote details"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Column - Info */}
              <div className="p-8 md:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-4 mb-8">
                    <div className="w-[3px] h-[40px] bg-primary flex-shrink-0 mt-2"></div>
                    <div>
                      <span className="text-foreground font-bold tracking-[1px] text-sm mb-2 block">
                        Initialize Project
                      </span>
                      
                      <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight leading-[1]">
                        Request a Quote
                      </h2>
                    </div>
                  </div>
                  <p className="text-[#6b6b6b] font-sans text-[16px] leading-relaxed mb-12 max-w-md">
                    Ready to get started? You work directly with the owner to ensure every specification is met. Reach out using the contact details below.
                  </p>

                  <div className="space-y-6 mb-16">
                    <div className="flex items-center gap-6 group">
                      <div className="w-14 h-14 bg-gray-50 border border-border flex items-center justify-center flex-shrink-0 text-foreground group-hover:text-primary transition-colors rounded-[4px]">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground font-sans text-sm mb-1">Direct Line</h4>
                        <a href="tel:+12012387523" className="text-foreground text-lg font-bold font-mono hover:text-primary transition-colors">
                          (201) 238-7523
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 group">
                      <div className="w-14 h-14 bg-gray-50 border border-border flex items-center justify-center flex-shrink-0 text-foreground group-hover:text-primary transition-colors rounded-[4px]">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground font-sans text-sm mb-1">Email Inquiry</h4>
                        <a href="mailto:ceo@elanoconstruction.com" className="text-foreground text-lg font-bold font-mono hover:text-primary transition-colors">
                          ceo@elanoconstruction.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CEO Info Card */}
                <div className="bg-gray-50 border-t border-border -mx-8 -mb-8 p-8 md:-mx-12 md:-mb-12 md:p-12 lg:-mx-16 lg:-mb-16 lg:p-16">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-primary flex items-center justify-center rounded-[4px]">
                      <span className="text-white text-2xl font-heading font-bold">FK</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold font-heading text-foreground tracking-tight">Farag Kalds</h4>
                      <p className="text-[#6b6b6b] font-sans text-sm mt-1">CEO & Founder</p>
                      <p className="text-[#6b6b6b] font-sans text-[13px] mt-2">
                        Over 20 Years of Commercial Experience
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Message */}
              <div className="bg-secondary p-8 md:p-12 lg:p-16 flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">We're Ready to Build</h3>
                  <p className="text-[#a0b0a2] font-sans text-[16px] leading-relaxed max-w-sm mx-auto">
                    Reach out today to discuss your next construction or renovation project. We provide comprehensive estimates and project timelines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCEO;
