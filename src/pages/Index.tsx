import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectCarousel from "@/components/ProjectCarousel";
import Services from "@/components/Services";
import ContactCEO from "@/components/ContactCEO";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProjectCarousel />
      <Services />
      <ContactCEO />
      <Footer />
    </div>
  );
};

export default Index;
