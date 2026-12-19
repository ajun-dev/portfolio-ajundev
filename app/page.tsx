import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { AboutSkillsSection } from "@/components/sections/AboutSkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedWorksSection />
      <AboutSkillsSection />
      <ContactSection />
    </>
  );
}
