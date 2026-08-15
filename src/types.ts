export type ThemeMode = 'light' | 'dark' | 'system';

export interface SocialLinks {
  email: string;
  phone: string;
  rawPhone: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface MetricItem {
  label: string;
  value: string;
  subtext?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI/ML' | 'Mobile & Android' | 'Web & Full-Stack' | 'IoT';
  date: string;
  role: string;
  featured: boolean;
  problem: string;
  solution: string;
  technologies: string[];
  achievements: string[];
  impactSummary: string;
  architectureHighlights: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  demoType?: 'nlp-evaluator' | 'mobile-preview' | 'code-walkthrough' | 'live-demo';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'Internship' | 'Full-Time' | 'Academic Lead';
  period: string;
  startDate: string;
  endDate: string;
  summary: string;
  responsibilities: string[];
  impacts: string[];
  technologies: string[];
  projectAssociated?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  scoreValue: string;
  description?: string;
  highlights?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'AI/ML' | 'Android' | 'IoT' | 'Core Engineering';
  credentialUrl?: string;
  skillsGained: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
  experienceLevel: 'Proficient' | 'Advanced' | 'Intermediate' | 'Familiar';
  category: string;
  tags?: string[];
  highlight?: boolean;
}

export interface SpokenLanguage {
  language: string;
  proficiency: 'Native' | 'Fluent' | 'Professional Working' | 'Conversational';
  locale: string;
}

export interface RecruiterFilter {
  id: 'all' | 'aiml' | 'android' | 'fullstack' | 'core';
  label: string;
  description: string;
  matchingSkills: string[];
}
