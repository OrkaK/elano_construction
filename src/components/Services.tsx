import { Building2, Home, HardHat, Wrench, Shield, Clock } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description: "Full-service commercial building from ground up, including offices, retail, and industrial facilities.",
  },
  {
    icon: Home,
    title: "Residential Building",
    description: "Custom homes and residential developments built to your exact specifications and highest standards.",
  },
  {
    icon: HardHat,
    title: "Project Management",
    description: "Expert oversight and coordination of all construction phases, ensuring on-time delivery.",
  },
  {
    icon: Wrench,
    title: "Renovations",
    description: "Transform existing spaces with our comprehensive renovation and remodeling services.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous quality control processes to ensure every project meets our high standards.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock availability for project updates, emergencies, and client communication.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold tracking-wider text-sm">WHAT WE OFFER</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to completion, we provide comprehensive construction solutions 
            tailored to meet your unique needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-card border border-border rounded-sm hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
