import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StreamingCapabilitiesSection } from "@/components/StreamingCapabilitiesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ExpertiseSection />
        <ProjectsSection />
        <StreamingCapabilitiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
