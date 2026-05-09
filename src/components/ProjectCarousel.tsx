import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

// Dynamically import all images from the assets folder
const images = import.meta.glob('@/assets/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default'
});

// Sort images by path to ensure consistent order
const sortedImages = Object.entries(images).sort((a, b) => a[0].localeCompare(b[0]));

// 1. Separate files starting with digits to put them in the middle
const digitFiles = sortedImages.filter(img => /^\d/.test(img[0].split('/').pop() || ''));
let finalImages = sortedImages.filter(img => !/^\d/.test(img[0].split('/').pop() || ''));

// 2. Extract the specific 4 files requested to be first
const targetOrder = ['IMG_0099', 'IMG_0111', 'IMG_0116', 'IMG_0120'];
const firstFour = [];

for (const id of targetOrder) {
  const index = finalImages.findIndex(img => img[0].includes(id));
  if (index !== -1) {
    firstFour.push(finalImages.splice(index, 1)[0]);
  }
}

// 3. Put the digitFiles in the middle of the remaining images
const middleIndex = Math.floor(finalImages.length / 2);
finalImages.splice(middleIndex, 0, ...digitFiles);

// 4. Prepend the targeted first four files
finalImages = [...firstFour, ...finalImages];

// Remove Project 6 as requested by the user
finalImages.splice(5, 1);

// Remove Project 10 and 11 as requested
finalImages.splice(10, 1);
finalImages.splice(9, 1);

// Remove Project 24 as requested
finalImages.splice(23, 1);

// Swap Project 6 and Project 7 (indices 5 and 6)
const temp = finalImages[5];
finalImages[5] = finalImages[6];
finalImages[6] = temp;

// 5. Move requested files to Project 8 through 13 (indices 7 through 12)
const specificPositionsOrder = [
  '1740179641175', 
  '1740179642010', 
  '1740179667766', 
  'Untitled design',
  'IMG_3244',
  'IMG_3245'
];
const specificPositionsFiles = [];

for (const id of specificPositionsOrder) {
  const index = finalImages.findIndex(img => img[0].includes(id));
  if (index !== -1) {
    specificPositionsFiles.push(finalImages.splice(index, 1)[0]);
  }
}

// Insert them at index 7
finalImages.splice(7, 0, ...specificPositionsFiles);

// Remove Project 11 (the bathtub) as requested
finalImages.splice(10, 1);

// Move Project 20 and Project 21 (roof framing pictures) to be right in front of the shingling pictures
const roofImages = finalImages.splice(19, 2);
finalImages.splice(16, 0, ...roofImages);

const projects = finalImages.map(([path, image], index) => {
  return {
    id: `PROJ-${(index + 1).toString().padStart(3, '0')}`,
    image: image as string,
    title: `Project ${index + 1}`,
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
      <section id="projects" className="py-24 bg-background border-b-2 border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="font-mono text-foreground uppercase tracking-widest">[ NO PROJECTS FOUND ]</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 pb-4">
          <div className="flex items-start gap-4">
            <div className="w-[3px] h-[40px] bg-primary flex-shrink-0 mt-2"></div>
            <div>
              <span className="text-foreground font-bold tracking-[1px] text-sm">
                Recent Work
              </span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground mt-2 tracking-tight">
                Featured Log
              </h2>
              <p className="text-[#6b6b6b] font-sans text-[16px] mt-4 max-w-lg leading-relaxed">
                Executed with precision. On time. On budget.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 bg-white border border-border rounded-[4px] flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 bg-primary border border-primary rounded-[4px] text-white flex items-center justify-center hover:bg-opacity-90 transition-colors shadow-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(50%-16px)] lg:flex-[0_0_calc(33.333%-22px)]"
              >
                <div className="group cursor-pointer">
                  {/* Image Container */}
                  <div className="relative overflow-hidden mb-6 rounded-[4px] shadow-sm flex items-center justify-center">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-auto h-auto max-w-full max-h-[450px] object-contain group-hover:scale-[1.02] transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  
                  {/* Metadata Container */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-foreground font-heading font-bold text-2xl tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-[4px] flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 group-hover:text-primary transition-colors text-border">
                       <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;
