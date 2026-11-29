export type ThemeMode = 'light' | 'dark';
export type ColorTheme = 'indigo' | 'emerald' | 'amber' | 'cyan';

export interface WhatIBringItem {
  badge: string;
  description: string;
}

export interface ProfileData {
  name: string;
  logoText: string;
  title: string;
  statusPill: string;
  eyebrow: string;
  headlinePrefix: string;
  headlineEmphasis: string;
  lead: string;
  resumeUrl: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  whatIBring: WhatIBringItem[];
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    whyThisMajorHeading: string;
    whyThisMajorText: string;
    photo: {
      src: string;
      fallbackSrc: string;
      alt: string;
      location: string;
    };
    gpa: {
      value: string;
      label: string;
      sub: string;
    };
    degree: {
      label: string;
      value: string;
      sub: string;
    };
    fellowships: {
      label: string;
      value: string;
      sub: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  footerLocation: string;
}

export interface DiagramEvidence {
  kind: 'diagram';
  title: string;
  mermaid: string;
}

export interface CodeEvidence {
  kind: 'code';
  title: string;
  code: string;
}

export interface TestEvidence {
  kind: 'test';
  title: string;
  command: string;
  output?: string;
  note?: string;
}

export type TechnicalEvidenceBlock = DiagramEvidence | CodeEvidence | TestEvidence;

export interface ProjectCaseStudy {
  problem: string;
  architectureHeading: string;
  architecture: string;
  hardBugAndTradeoffParagraphs: string[];
  result: string;
  whatIdDoDifferently: string;
}

export interface ProjectItem {
  id: string;
  badge: string;
  title: string;
  titleHref?: string;
  description: string;
  role: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  media: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  caseStudy: ProjectCaseStudy;
  technicalEvidence: TechnicalEvidenceBlock[];
}

export interface FieldNote {
  id: string;
  date: string;
  badge: string;
  title: string;
  description: string;
  keyReflection: string;
  tags: string[];
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  modalTitle: string;
  pdfPath: string;
}
