import { ArrowRight } from "lucide-react";

// Dynamically import one image for the hero background
// We'll take the first one available
const images = import.meta.glob('@/assets/*.{jpg,jpeg,png,JPG,JPEG,PNG,heic,HEIC}', {
  eager: true,
  import: 'default'
});

const imagePaths = Object.values(images) as string[];
const heroImage = imagePaths.length > 0 ? imagePaths[0] : "";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {heroImage && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
      )}
      {!heroImage && (
        <div className="absolute inset-0 bg-muted" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20">
        <div className="max-w-3xl">
          <div className="inline-block bg-primary/20 border border-primary/40 px-4 py-2 rounded-sm mb-6">
            <span className="text-primary font-medium tracking-wide text-sm">
              BUILDING EXCELLENCE SINCE 2005
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-card-foreground mb-6 leading-tight">
            We Build{" "}
            <span className="text-primary">Dreams</span>
            <br />
            Into Reality
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Elano Construction LLC delivers exceptional commercial and residential
            construction services with unmatched quality and dedication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-sm hover:bg-primary/90 transition-all group"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 border-2 border-card-foreground/30 text-card-foreground px-8 py-4 text-lg font-semibold rounded-sm hover:border-primary hover:text-primary transition-colors"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-card-foreground/60 text-sm tracking-wider">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
