import { Mail, Phone, RefreshCcw, X } from "lucide-react";
import { useState } from "react";

const ContactCEO = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 [perspective:2000px]">
        
        {/* Flip Inner */}
        <div 
          className="relative w-full transition-transform duration-1000 [transform-style:preserve-3d]"
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          
          {/* FRONT FACE */}
          <div 
            className={`absolute inset-0 w-full h-full [backface-visibility:hidden] bg-secondary flex flex-col items-center justify-center border-t-8 border-primary cursor-pointer group hover:bg-secondary/95 transition-colors z-20 shadow-sm ${isFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}
            onClick={() => setIsFlipped(true)}
          >
            <h2 className="text-5xl md:text-8xl font-heading font-black text-white tracking-tighter mb-8 group-hover:scale-[1.02] transition-transform duration-500">
              NEED A QUOTE?
            </h2>
            <div className="flex items-center gap-4 text-primary font-mono font-bold tracking-widest uppercase text-sm">
              <span>Click to Reveal</span>
              <RefreshCcw className="w-5 h-5 group-hover:animate-spin" />
            </div>
          </div>

          {/* BACK FACE */}
          <div className="w-full [backface-visibility:hidden] [transform:rotateY(180deg)] relative z-10">
            <div className="grid lg:grid-cols-2 gap-0 border border-border bg-white shadow-sm relative">
              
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
              <div className="bg-secondary p-8 md:p-12 lg:p-16 flex items-center justify-center min-h-[400px] relative">
                
                {/* Flip Back Button */}
                <button 
                  onClick={() => setIsFlipped(false)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center hover:bg-primary text-white transition-colors rounded-[4px]"
                  aria-label="Flip back"
                  title="Flip back"
                >
                   <X className="w-5 h-5" />
                </button>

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
