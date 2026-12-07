export type ProjectCategory =
  | 'All'
  | 'Edge AI & Vision'
  | 'Optimization & ML'
  | 'Android & Systems'
  | 'NLP & Recommenders'
  | 'GenAI & Agents';

export type ProjectTier = 'flagship' | 'featured' | 'directory';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  accent?: boolean;
}

export interface ArchitectureStep {
  from: string;
  to: string;
  label?: string;
}

export interface BenchmarkMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  status?: 'implemented' | 'in-development' | 'prototype';
}

export interface ProjectCaseStudy {
  problemStatement: string;
  proposedSolution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  architectureFlow?: string[];
  developmentWorkflow: string[];
  features: FeatureItem[];
  benchmarks: BenchmarkMetric[];
  engineeringNotes?: string[];
  caveatsAndScope: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  category: Exclude<ProjectCategory, 'All'>;
  statusLabel: string;
  shortDescription: string;
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  visualType: 'screenshots' | 'architecture-preview';
  highlightMetrics: { label: string; value: string }[];
  caseStudy: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  location?: string;
  summary: string;
  workAreas: string[];
  associatedResults: {
    label: string;
    metric: string;
    detail: string;
  }[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  context: string;
  editableNote?: string;
  link?: {
    label: string;
    url: string;
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  focusAreas: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  status: 'configured' | 'placeholder';
  imageSrc?: string;
  verificationUrl?: string;
  note?: string;
}

export interface SocialProfile {
  id: 'github' | 'linkedin' | 'leetcode';
  name: string;
  handle: string;
  url: string;
  description: string;
}

export interface ContactConfig {
  email: string | null;
  formEndpoint: string | null;
  availabilityNote: string;
  preferredChannelsNote: string;
}

export interface ResumeConfig {
  pdfUrl: string | null;
  lastUpdatedLabel: string;
  unavailableMessage: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    role: string;
    positioning: string[];
    location: string;
    degreeShort: string;
    university: string;
    duration: string;
    cgpa: string;
    heroHeadline: string;
    heroSubheading: string;
    bioParagraphs: string[];
    focusPillars: { title: string; detail: string }[];
  };
  socialProfiles: SocialProfile[];
  otherRepositories: {
    name: string;
    description: string;
    url: string;
  }[];
  resumeConfig: ResumeConfig;
  contactConfig: ContactConfig;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: Project[];
  achievements: AchievementItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
