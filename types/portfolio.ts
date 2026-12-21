export type WorkTrack = "semua" | "frontend" | "ui-ux";

export type ProjectCategory = "semua" | "mobile-web" | "web-platform";

export interface WorkLink {
  readonly label: string;
  readonly url: string;
  readonly kind?: "prototype" | "figma" | "demo" | "github" | "external";
}

export interface UiUxProject {
  readonly id: string;
  readonly title: string;
  readonly categoryLabel: string;
  readonly year: string;
  readonly filterCategory: Exclude<ProjectCategory, "semua">;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  /** Daftar tautan langsung (link pertama jadi aksi utama saat gambar diklik) */
  readonly links: readonly WorkLink[];
}

export interface FrontendProject {
  readonly id: string;
  readonly title: string;
  readonly techLabel: string;
  readonly year: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  /** Tautan langsung ke website / Live Demo */
  readonly liveUrl: string;
  /** Tautan opsional ke repositori GitHub */
  readonly repoUrl?: string;
  /** Tautan tambahan opsional (misal Prototype Figma & File Figma untuk proyek Design-to-Code) */
  readonly extraLinks?: readonly WorkLink[];
}

export interface PersonalPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface ProfileData {
  readonly fullName: string;
  readonly brandMark: string;
  readonly role: string;
  readonly location: string;
  readonly availabilityLabel: string;
  readonly heroHeadline: string;
  readonly heroSubheadline: string;
  readonly heroPortrait: PersonalPhoto;
  readonly aboutTitle: string;
  readonly aboutParagraphs: readonly string[];
  readonly careerHighlights: readonly {
    readonly metric: string;
    readonly label: string;
    readonly detail: string;
  }[];
  readonly education: readonly {
    readonly institution: string;
    readonly status: string;
    readonly detail: string;
  }[];
  readonly principles: readonly {
    readonly title: string;
    readonly description: string;
  }[];
  readonly skills: readonly {
    readonly name: string;
    readonly detail: string;
  }[];
  readonly tools: readonly {
    readonly name: string;
    readonly category: string;
    readonly description: string;
  }[];
  readonly contact: {
    readonly heading: string;
    readonly description: string;
    readonly email: string;
    readonly whatsappNumber: string;
    readonly whatsappDisplay: string;
    readonly whatsappUrl: string;
    readonly instagramUrl: string;
    readonly instagramLabel: string;
    readonly githubUrl: string;
    readonly githubLabel: string;
    readonly cvPath: string;
    readonly cvFilename: string;
  };
}
