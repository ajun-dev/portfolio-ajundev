import type { LocalizedStringList, LocalizedText } from "@/lib/i18n/types";

export type ProjectCategory = "semua" | "mobile" | "web";

export interface WorkLink {
  readonly label: LocalizedText;
  readonly url: string;
  readonly kind?: "prototype" | "figma" | "demo" | "github" | "external";
}

export interface CaseStudyProblem {
  readonly id: string;
  readonly rule: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly userImpact: LocalizedText;
  readonly businessImpact: LocalizedText;
}

export interface CaseStudyBeforeAfter {
  readonly id: string;
  readonly title: LocalizedText;
  readonly before: LocalizedText;
  readonly after: LocalizedText;
  readonly linkedProblem: string;
}

export interface CaseStudyUtTask {
  readonly id: string;
  readonly scenario: LocalizedText;
  readonly startPoint: LocalizedText;
  readonly successCriteria: LocalizedText;
  readonly followUpQuestion: LocalizedText;
}

export interface CaseStudyAnalysisRow {
  readonly task: string;
  readonly participant: LocalizedText;
  readonly worked: LocalizedText;
  readonly didntWork: LocalizedText;
  readonly insight: LocalizedText;
  readonly priority: string;
  readonly isExample?: boolean;
}

export interface CaseStudyIterationRow {
  readonly id: string;
  readonly label: LocalizedText;
  readonly finding: LocalizedText;
  readonly change: LocalizedText;
  readonly expectedImpact: LocalizedText;
  readonly retestPlan: LocalizedText;
}

export interface ProjectCaseStudy {
  readonly disclaimer: LocalizedText;
  readonly role: LocalizedText;
  readonly scope: LocalizedText;
  readonly standards: readonly string[];
  readonly figjamUrl: string;
  readonly figjamLabel: LocalizedText;
  readonly overviewParagraphs: LocalizedStringList;
  readonly deliverables: LocalizedStringList;
  readonly problems: readonly CaseStudyProblem[];
  readonly beforeAfter: readonly CaseStudyBeforeAfter[];
  readonly testingStatus: LocalizedText;
  readonly testingNote: LocalizedText;
  readonly utTasks: readonly CaseStudyUtTask[];
  readonly analysisRows: readonly CaseStudyAnalysisRow[];
  readonly iterations: readonly CaseStudyIterationRow[];
  readonly challenges: readonly {
    readonly title: LocalizedText;
    readonly detail: LocalizedText;
  }[];
  readonly futureImprovements: LocalizedStringList;
  readonly keyTakeaways: LocalizedStringList;
}

export interface UiUxProject {
  readonly id: string;
  readonly title: string;
  readonly categoryLabel: LocalizedText;
  readonly year: string;
  readonly filterCategories: readonly Exclude<ProjectCategory, "semua">[];
  readonly summary: LocalizedText;
  readonly highlights: LocalizedStringList;
  readonly image: string;
  readonly imageAlt: LocalizedText;
  readonly imageAspect?: "4/3" | "16/9";
  /** Direct links (shown as action buttons on card; max 3 recommended) */
  readonly links: readonly WorkLink[];
  /** Optional deep-dive 6-section case study opened via modal */
  readonly caseStudy?: ProjectCaseStudy;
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
