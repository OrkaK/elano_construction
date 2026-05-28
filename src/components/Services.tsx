import { Building2, Home, HardHat, Wrench, Shield, Clock } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const services = [
  {
    icon: Building2,
    id: "01",
    title: "Commercial",
    description: "Complete commercial construction, including office build-outs, retail spaces, and industrial facilities.",
  },
  {
    icon: Home,
    id: "02",
    title: "Residential",
    description: "New home construction, additions, and residential developments built to last.",
  },
  {
    icon: HardHat,
    id: "03",
    title: "Management",
    description: "On-site management and coordination to keep your project on schedule and budget.",
  },
  {
    icon: Wrench,
    id: "04",
    title: "Renovations",
    description: "Full-scale renovations and remodeling for your home or business.",
  },
  {
    icon: Shield,
    id: "05",
    title: "Assurance",
    description: "We stand behind our work with thorough inspections at every stage of the project.",
  },
  {
    icon: Clock,
    id: "06",
    title: "Support",
    description: "We communicate clearly and are always available to answer your questions during the build.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="mb-16 flex items-start gap-4">
            <div className="w-[3px] h-[40px] bg-primary flex-shrink-0 mt-2"></div>
            <div>
              <span className="text-foreground font-bold tracking-[1px] text-sm">
                Our Capabilities
              </span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground mt-2 tracking-tight max-w-3xl">
                Infrastructure & Operations
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 150}>
              <div
                className="p-8 md:p-10 bg-background border border-border hover:-translate-y-[4px] hover:shadow-lg transition-all duration-300 h-full"
              >
                <div className="flex justify-between items-start mb-12">
                   <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full transition-colors group-hover:bg-primary/10">
                      <service.icon className="w-6 h-6 text-foreground" strokeWidth={1.5} />
                   </div>
                   <span className="font-mono text-xl font-bold text-border">
                      {service.id}
                   </span>
                </div>
                
                <div>
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-[#6b6b6b] font-sans text-[15px] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
