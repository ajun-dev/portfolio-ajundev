import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { AboutSkillsSection } from "@/components/sections/AboutSkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPortfolioJsonLd } from "@/data/seo";

export default function HomePage() {
  const jsonLd = JSON.stringify(buildPortfolioJsonLd()).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <HeroSection />
      <SelectedWorksSection />
      <AboutSkillsSection />
      <ContactSection />
    </>
  );
}
