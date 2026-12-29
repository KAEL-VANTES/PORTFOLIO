import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { JourneySection } from "@/components/JourneySection";
import { FutureSection } from "@/components/FutureSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { hasPortraitAsset } from "@/lib/portrait";

export default function HomePage() {
  const portraitExists = hasPortraitAsset();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#09182B]">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection portraitExists={portraitExists} />
        <AboutSection portraitExists={portraitExists} />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <FutureSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
