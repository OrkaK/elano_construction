import HeroImage from '../assets/IMG_0684.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-stretch overflow-hidden bg-secondary">
      {/* Subtle Blueprint Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          backgroundPosition: '-1px -1px'
        }}
      />

      <div className="relative z-10 w-full flex flex-col md:flex-row">
        <div className="w-full md:w-[55%] flex items-center pt-32 pb-20 pl-6 pr-6 md:pl-12 lg:pl-24 xl:pl-32">
          <div className="max-w-[600px] w-full">
            {/* Badge */}
            <div className="inline-block border-l-[3px] border-primary pl-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100 fill-mode-both">
              <span className="font-mono text-[10px] text-white uppercase tracking-[4px]">
                LOCAL NJ CONTRACTOR
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-bold text-[56px] md:text-[68px] text-white leading-[0.9] tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-both">
              Reliable <span className="text-primary block mt-2 mb-2">Construction</span>
              In New Jersey
            </h1>

            {/* Subheading */}
            <p className="font-sans font-normal text-[17px] text-[#a0b0a2] max-w-[520px] mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both">
              Elano Construction LLC provides trusted commercial and residential building, remodeling, and project management services across New Jersey.
            </p>

            {/* Actions */}
            <div className="flex flex-col items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-both">
              <a
                href="#contact"
                className="relative overflow-hidden flex items-center justify-center bg-primary text-white font-heading font-bold text-[18px] tracking-[1px] h-[52px] px-10 rounded-[4px] hover:bg-opacity-90 transition-colors group"
              >
                <span className="relative z-10">Get a Free Quote</span>
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shine pointer-events-none" style={{ backgroundSize: '200% 100%' }}></div>
              </a>
              <a href="tel:+12012387523" className="font-mono text-[14px] text-[#a0b0a2] hover:text-white transition-colors mt-2">
                Call us directly: (201) 238-7523
              </a>
            </div>
          </div>
        </div>

        {/* Right Column (45%) */}
        <div className="relative w-full md:w-[45%] bg-[#1a1a1a] border-l border-[#2a2a2a] flex items-center justify-center min-h-[300px] md:min-h-screen overflow-hidden">
          <img 
            src={HeroImage} 
            alt="Featured Construction Project" 
            className="absolute inset-0 w-full h-full object-cover object-center animate-slow-zoom"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
