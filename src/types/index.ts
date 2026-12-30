export type Locale = 'ENG' | 'FRA' | 'ARA';

export type ProjectKey = 'hiven' | 'northline' | 'sinners' | 'sahara' | 'blendy';

export type MenuActionKey = 'work' | 'about' | 'services' | 'contact';

export type NavSectionKey = ProjectKey | 'about' | 'services' | 'contact';

export type DisciplineKey = 'logo' | 'brand' | 'web' | 'motion' | 'packaging';

export interface ModalDetailContent {
  title: string;
  lead: string;
  previewImage?: string;
  previewSrcSet?: string;
  previewAlt?: string;
  items: readonly { label: string; detail: string }[];
  actionLabel: string;
}

export interface ProjectText {
  label: string;
  summary: string;
  alt: string;
  disciplines: readonly DisciplineKey[];
}

export type ServiceKey = 'strategy' | 'identity' | 'webDesign' | 'development';

export interface ServiceItem {
  key: ServiceKey;
  title: string;
  body: string;
}

export interface WhatWeDoContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  services: readonly ServiceItem[];
}

export type ProcessStepKey = 'discovery' | 'direction' | 'design' | 'delivery';

export interface ProcessStep {
  key: ProcessStepKey;
  title: string;
  body: string;
}

export interface HowWeWorkContent {
  eyebrow: string;
  headlineLines: readonly [string, string, string, string];
  steps: readonly ProcessStep[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  lead: string;
  cta: string;
  items: readonly FaqItem[];
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface TeamMember {
  name: string;
  role: string;
  stack: string;
  summary: string;
}

export interface AboutContent {
  eyebrow: string;
  headlineLines: readonly [string, string, string, string];
  paragraph1: string;
  paragraph2: string;
  team: readonly TeamMember[];
  facts: readonly AboutFact[];
  cta: string;
}

export interface ContactContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  lead: string;
  emailLabel: string;
  email: string;
  foundersLabel: string;
  founders: string;
  languagesLabel: string;
  languages: string;
  nameLabel: string;
  namePlaceholder: string;
  emailFieldLabel: string;
  emailPlaceholder: string;
  scopeLabel: string;
  scopeOptions: readonly string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  errorRequired: string;
  errorEmail: string;
  successTitle: string;
  successBody: string;
  resetLabel: string;
  footerCopyright: string;
}

export interface FooterContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
  wordmark: string;
  studioTagline: string;
  mailLabel: string;
  email: string;
  copyright: string;
}

export interface TranslationContent {
  leftPitchLine1: string;
  leftPitchLine2: string;
  leftCta: string;
  heroHeadline: readonly [string, string, string, string];
  strategyParagraph: string;
  awardsLine1: string;
  awardsLine2Prefix: string;
  awardsLine2Italic: string;
  awardsLine2Suffix: string;
  pragueLine1: string;
  pragueLine2: string;
  selectedWorkTitle: string;
  projects: Record<ProjectKey, ProjectText>;
  whatWeDo: WhatWeDoContent;
  howWeWork: HowWeWorkContent;
  about: AboutContent;
  faq: FaqContent;
  contact: ContactContent;
  footer: FooterContent;
  menuLabels: Record<'work' | 'about' | 'services' | 'contact', string>;
  disciplineTooltips: Record<DisciplineKey, string>;
  overlayContent: Record<NavSectionKey, ModalDetailContent>;
}
