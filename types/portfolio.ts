import type { LocalizedStringList, LocalizedText } from "@/lib/i18n/types";

export type WorkTrack = "semua" | "frontend" | "ui-ux";

export type ProjectCategory = "semua" | "mobile-web" | "web-platform";

export interface WorkLink {
  readonly label: LocalizedText;
  readonly url: string;
  readonly kind?: "prototype" | "figma" | "demo" | "github" | "external";
}

export interface UiUxProject {
  readonly id: string;
  readonly title: string;
  readonly categoryLabel: LocalizedText;
  readonly year: string;
  readonly filterCategory: Exclude<ProjectCategory, "semua">;
  readonly summary: LocalizedText;
  readonly highlights: LocalizedStringList;
  readonly image: string;
  readonly imageAlt: LocalizedText;
  /** Direct links (first link is primary action when clicking cover image) */
  readonly links: readonly WorkLink[];
}

export interface FrontendProject {
  readonly id: string;
  readonly title: string;
  readonly techLabel: string;
  readonly year: string;
  readonly summary: LocalizedText;
  readonly highlights: LocalizedStringList;
  readonly image: string;
  readonly imageAlt: LocalizedText;
  /** Direct live demo URL */
  readonly liveUrl: string;
  /** Optional GitHub repository URL */
  readonly repoUrl?: string;
  /** Optional extra links (e.g., Figma Prototype & Figma Design File) */
  readonly extraLinks?: readonly WorkLink[];
}

export interface PersonalPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
}

export interface ProfileData {
  readonly fullName: string;
  readonly brandMark: string;
  readonly role: string;
  readonly location: LocalizedText;
  readonly availabilityLabel: LocalizedText;
  readonly heroHeadline: LocalizedText;
  readonly heroSubheadline: LocalizedText;
  readonly heroPortrait: PersonalPhoto;
  readonly aboutTitle: LocalizedText;
  readonly aboutParagraphs: LocalizedStringList;
  readonly careerHighlights: readonly {
    readonly metric: LocalizedText;
    readonly label: LocalizedText;
    readonly detail: LocalizedText;
  }[];
  readonly education: readonly {
    readonly institution: string;
    readonly status: LocalizedText;
    readonly detail: LocalizedText;
  }[];
  readonly principles: readonly {
    readonly title: LocalizedText;
    readonly description: LocalizedText;
  }[];
  readonly skills: readonly {
    readonly name: string;
    readonly detail: LocalizedText;
  }[];
  readonly tools: readonly {
    readonly name: string;
    readonly category: LocalizedText;
    readonly description: LocalizedText;
  }[];
  readonly contact: {
    readonly heading: LocalizedText;
    readonly description: LocalizedText;
    readonly email: string;
    readonly whatsappNumber: string;
    readonly whatsappDisplay: string;
    readonly whatsappUrl: LocalizedText;
    readonly instagramUrl: string;
    readonly instagramLabel: string;
    readonly githubUrl: string;
    readonly githubLabel: string;
    readonly cvPath: string;
    readonly cvFilename: string;
  };
}
