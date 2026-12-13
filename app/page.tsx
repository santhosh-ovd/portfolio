import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ArchitectureShowcase } from "@/components/ArchitectureShowcase";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CaseStudies } from "@/components/CaseStudies";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ArchitectureShowcase />
        <SkillsMatrix />
        <ExperienceTimeline />
        <CaseStudies />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
