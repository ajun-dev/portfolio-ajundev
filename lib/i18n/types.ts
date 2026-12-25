export type Locale = "id" | "en";

export const SUPPORTED_LOCALES: readonly Locale[] = ["id", "en"];
export const DEFAULT_LOCALE: Locale = "id";

export interface LocalizedText {
  readonly id: string;
  readonly en: string;
}

export interface LocalizedStringList {
  readonly id: readonly string[];
  readonly en: readonly string[];
}

export interface TranslationDictionary {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly common: {
    readonly skipToContent: string;
    readonly openInNewTab: string;
    readonly languageGroupLabel: string;
    readonly switchToId: string;
    readonly switchToEn: string;
    readonly switchedToAnnouncement: string;
    readonly switchToDarkMode: string;
    readonly switchToLightMode: string;
    readonly switchedToDarkAnnouncement: string;
    readonly switchedToLightAnnouncement: string;
    readonly darkModeLabel: string;
    readonly lightModeLabel: string;
  };
  readonly nav: {
    readonly primaryAriaLabel: string;
    readonly mobileAriaLabel: string;
    readonly homeAriaLabel: string;
    readonly works: string;
    readonly about: string;
    readonly contact: string;
    readonly contactCta: string;
    readonly openMenu: string;
    readonly closeMenu: string;
  };
  readonly hero: {
    readonly viewWorksCta: string;
    readonly downloadCvCta: string;
    readonly downloadCvAriaLabel: string;
    readonly roleLabel: string;
    readonly focusLabel: string;
    readonly focusValue: string;
    readonly toolsLabel: string;
    readonly toolsValue: string;
  };
  readonly works: {
    readonly indexLabel: string;
    readonly title: string;
    readonly description: string;
    readonly filterAriaLabel: string;
    readonly filterAllUiUx: string;
    readonly filterMobileWeb: string;
    readonly filterWebPlatform: string;
    readonly badgeUiUx: string;
    readonly openLinkPrefix: string;
    readonly keyFeaturesPrefix: string;
    readonly comingSoon: string;
    readonly showingPrefix: string;
    readonly showingOf: string;
    readonly showingSuffix: string;
    readonly showLess: string;
    readonly showMorePrefix: string;
    readonly showMoreSuffix: string;
    readonly readCaseStudy: string;
    readonly openFigjam: string;
  };
  readonly caseStudy: {
    readonly closeLabel: string;
    readonly disclaimerLabel: string;
    readonly sectionOverview: string;
    readonly sectionProblems: string;
    readonly sectionRedesign: string;
    readonly sectionTesting: string;
    readonly sectionChallenges: string;
    readonly sectionFuture: string;
    readonly roleLabel: string;
    readonly scopeLabel: string;
    readonly standardsLabel: string;
    readonly deliverablesLabel: string;
    readonly userImpactLabel: string;
    readonly businessImpactLabel: string;
    readonly beforeLabel: string;
    readonly afterLabel: string;
    readonly utScenariosHeading: string;
    readonly analysisHeading: string;
    readonly iterationHeading: string;
    readonly colTask: string;
    readonly colParticipant: string;
    readonly colWorked: string;
    readonly colDidntWork: string;
    readonly colInsight: string;
    readonly colPriority: string;
    readonly futureHeading: string;
    readonly takeawaysHeading: string;
    readonly emptyCell: string;
    readonly scenarioLabel: string;
    readonly startLabel: string;
    readonly criteriaLabel: string;
    readonly retestLabel: string;
  };
  readonly about: {
    readonly indexLabel: string;
    readonly aboutEyebrow: string;
    readonly educationHeading: string;
    readonly principlesHeading: string;
    readonly skillsHeading: string;
    readonly skillsCountSuffix: string;
    readonly toolsHeading: string;
    readonly toolsBadge: string;
  };
  readonly contact: {
    readonly indexLabel: string;
    readonly directChannelsEyebrow: string;
    readonly whatsappAriaLabel: string;
    readonly copyEmailAriaLabel: string;
    readonly copyEmailLabel: string;
    readonly copiedEmailLabel: string;
    readonly copyShort: string;
    readonly copiedShort: string;
    readonly socialHeading: string;
    readonly instagramAriaLabel: string;
    readonly githubAriaLabel: string;
    readonly formEyebrow: string;
    readonly draftReadyTitle: string;
    readonly draftReadyDescription: string;
    readonly sendViaWhatsapp: string;
    readonly sendViaEmail: string;
    readonly writeNewMessage: string;
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly emailLabel: string;
    readonly emailPlaceholder: string;
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly responseTimeNote: string;
    readonly submitLabel: string;
    readonly submittingLabel: string;
    readonly errName: string;
    readonly errEmail: string;
    readonly errMessage: string;
    readonly draftSubjectPrefix: string;
    readonly draftGreeting: string;
    readonly draftNameField: string;
    readonly draftEmailField: string;
    readonly draftMessageField: string;
  };
  readonly notFound: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly backHome: string;
  };
}
