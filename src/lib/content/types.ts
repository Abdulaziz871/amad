export type ProgramSlug = "ip" | "bootcamps" | "venture-clinic";

export interface Stat {
  value: string;
  label: string;
}

export interface FormField {
  name: string;
  label: string;
  type: "text" | "select" | "textarea" | "file";
  placeholder?: string;
  options?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProgramSummary {
  slug: ProgramSlug;
  /** "open" programs accept direct applications; "qualified" ones only admit teams promoted from another program. */
  access: "open" | "qualified";
  /** For "qualified" programs: the programs whose qualifying teams move on to this one. */
  qualifiesFrom?: ProgramSlug[];
  /**
   * For "open" programs: the first and last registration days, "YYYY-MM-DD" in Saudi time. The status
   * badge and the application form follow them: locked before `opens` and after `closes`, open in
   * between. Without `closes`, registration stays open.
   */
  registration?: { opens: string; closes?: string };
  title: string;
  englishName: string;
  description: string;
  features: string[];
  cta: string;
}

/** A phrase to colour inside a text, in one of the brand tones. */
export type TextHighlight = { text: string; tone: "ink" | "copper" | "accent" };

export type GoalIcon = "ecosystem" | "nation" | "value" | "solutions" | "people" | "culture";

export type BenefitIcon = "asset" | "market" | "route" | "network";

export interface BenefitCard {
  icon: BenefitIcon;
  title: string;
  description: string;
}

export interface JourneyStep {
  title: string;
  description: string;
}

export interface ProgramDetail {
  slug: ProgramSlug;
  englishName: string;
  title: string;
  tagline?: string;
  intro: string;
  audience: string;
  benefits: {
    title: string;
    items: string[];
    /** When set, benefits render as icon cards instead of the plain `items` checklist. */
    cards?: BenefitCard[];
  };
  criteria?: {
    title: string;
    subtitle?: string;
    items: { title: string; description: string }[];
  };
  journey: {
    title: string;
    subtitle?: string;
    steps: JourneyStep[];
  };
  faq?: FaqItem[];
  form: {
    title: string;
    subtitle: string;
    extraFields: FormField[];
    embedUrl?: string;
  };
  cta: string;
  /** Where the hero button scrolls to; defaults to the application form. */
  ctaTarget?: "apply" | "criteria";
  /** Set to false for programs that don't take public applications. */
  showApplicationForm?: boolean;
}

export type LandmarkIcon = "riyadh" | "jeddah" | "eastern";

export interface CityPlace {
  name: string;
  landmark: string;
  icon: LandmarkIcon;
  /** The dates the program runs in this city, shown under its name. */
  dates?: string;
}

export interface JourneyMilestone {
  title: string;
  timing: string;
  description?: string;
  /** Host cities shown as landmark cards on the step. */
  places?: CityPlace[];
}

export interface WhyAmadCard {
  title: string;
  description: string;
}

export interface SiteContent {
  brandName: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    programs: string;
    journey: string;
    faq: string;
    gallery: string;
    registerInterest: string;
    langSwitch: string;
    theme: { light: string; dark: string };
  };
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    subtitleHighlights?: TextHighlight[];
    ctaPrimary: string;
    ctaSecondary: string;
    ctaVideo: string;
    closeVideo: string;
    programsStripLabel: string;
  };
  /** Countdown to the official launch: the full-screen intro and the line in the hero. */
  launch: {
    title: string;
    date: string;
    subtitle: string;
    enter: string;
    heroLabel: string;
    launched: string;
  };
  countdownUnits: { days: string; hours: string; minutes: string; seconds: string };
  /** What replaces the application form while registration is not open; "{date}" becomes the opening date. */
  registrationGate: {
    soonTitle: string;
    soonBody: string;
    closedTitle: string;
    closedBody: string;
    notify: string;
    explore: string;
  };
  about: {
    title: string;
    /** First entry is the lead statement; the rest are body paragraphs. */
    paragraphs: string[];
    /** Phrases in the body paragraphs to colour, cycling through the brand tones in order. */
    highlights: string[];
  };
  goals: {
    title: string;
    items: { icon: GoalIcon; text: string }[];
  };
  whyAmad: {
    eyebrow: string;
    title: string;
    cards: WhyAmadCard[];
    statsTitle: string;
    stats: Stat[];
  };
  programsOverview: {
    learnMore: string;
    pathwayNote: string;
    subtitle: string;
    subtitleHighlights?: TextHighlight[];
    statusOpen: string;
    /** Shown before registration opens; "{date}" becomes the opening date. */
    statusSoon: string;
    /** Shown once registration has ended. */
    statusClosed: string;
    statusQualified: string;
    hint: string;
    standalone: string;
    steps: { apply: string; qualify: string; grow: string };
    comingSoon: { label: string; text: string; cta: string };
  };
  programs: ProgramSummary[];
  programDetails: Record<ProgramSlug, ProgramDetail>;
  journey: {
    eyebrow: string;
    title: string;
    tagline: string;
    milestones: JourneyMilestone[];
  };
  gallery: {
    title: string;
    videoCaption: string;
    viewer: { previous: string; next: string; close: string; expand: string; drag: string };
  };
  partners: {
    title: string;
    sponsorshipLine: string;
    alinma: { name: string; description: string };
    falak: { name: string; description: string };
  };
  clients: {
    title: string;
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  footer: {
    followUs: string;
    quickLinks: string;
    registerInterest: string;
    legal: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    /** Button that opens the Google Form for registering interest. */
    cta: string;
  };
  applicationForm: {
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    agreeLabel: string;
    submit: string;
    successTitle: string;
    successBody: string;
  };
}

