import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

const SITE_URL = "https://portfolio-ajundev.vercel.app";

export function buildPortfolioJsonLd(): Record<string, unknown> {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const allWorks = PROJECTS.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    genre: project.categoryLabel.id,
    description: project.summary.id,
    url: project.links[0]?.url ?? SITE_URL,
    image: `${SITE_URL}${project.image}`,
    author: { "@id": personId },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.fullName,
        alternateName: ["AjunDev", "AjunDev.", "Arjuna Wijaksono", "ajun-dev"],
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.heroPortrait.src}`,
        jobTitle: PROFILE.role,
        description: PROFILE.heroSubheadline.id,
        email: `mailto:${PROFILE.contact.email}`,
        telephone: PROFILE.contact.whatsappNumber,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sukabumi",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
        sameAs: [PROFILE.contact.githubUrl, PROFILE.contact.instagramUrl],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Universitas Ibn Khaldun Bogor",
          },
          {
            "@type": "EducationalOrganization",
            name: "SMK Informatika CBI",
          },
        ],
        knowsAbout: [
          "UI/UX Design",
          "Product Design",
          "Design System",
          "Figma",
          "Wireframing & Prototyping",
          "Information Architecture",
          "Usability Testing",
          "Web & Mobile Accessibility (WCAG 2.2 AA)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: "Arjuna Dwi Wijaksono (AjunDev), UI/UX Design Portfolio",
        alternateName: ["AjunDev Portfolio", "Portofolio Arjuna Dwi Wijaksono"],
        description:
          "Website portofolio UI/UX Design Arjuna Dwi Wijaksono (AjunDev) dari Sukabumi, Jawa Barat.",
        inLanguage: ["id-ID", "en-US"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        inLanguage: "id-ID",
        dateModified: "2026-12-24",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#selected-works`,
        name: "Selected UI/UX Case Studies, Arjuna Dwi Wijaksono (AjunDev)",
        numberOfItems: allWorks.length,
        itemListElement: allWorks.map((work, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: work,
        })),
      },
    ],
  };
}
