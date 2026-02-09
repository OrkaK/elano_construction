import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Dynamically import all images from the assets folder
const images = import.meta.glob('@/assets/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default'
});

// Sort images by path to ensure consistent order
const sortedImages = Object.entries(images).sort((a, b) => a[0].localeCompare(b[0]));

const projects = sortedImages.map(([path, image], index) => {
  return {
    image: image as string,
    title: `Project ${index + 1}`,
    description: "Detailed view of our construction project.", // Placeholder
  };
});

const ProjectCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-24 bg-muted">
        <div className="container mx-auto px-6 text-center">
          <p>No projects found.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 bg-muted">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-semibold tracking-wider text-sm">OUR PROJECTS</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-2">
              Featured Work
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 border-2 border-secondary rounded-sm flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 bg-primary text-primary-foreground rounded-sm flex items-center justify-center hover:bg-primary/90 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-[0_0_auto] min-w-0"
              >
                <div className="group cursor-pointer relative">
                  <div className="rounded-sm overflow-hidden h-[300px] md:h-[450px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-auto h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-white font-bold text-xl truncate">
                        {project.title}
                      </h3>
                      <p className="text-white/80 text-sm">{project.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground mt-8">
          Swipe or use arrows to explore our projects
        </p>
      </div>
    </section>
  );
};

export default ProjectCarousel;
