// All portfolio data lives in /content/data/*.json — edit those files (no
// code changes) to add projects, skills, certifications or jobs.
// Icons are referenced by name and resolved through lib/icons.ts.
import { getIcon, type IconComponent } from './icons';
import socialsJson from '../content/data/socials.json';
import skillsJson from '../content/data/skills.json';
import projectsJson from '../content/data/projects.json';
import certificationsJson from '../content/data/certifications.json';
import experienceJson from '../content/data/experience.json';
import type { Language } from '../context/LanguageContext';

export interface SocialLink {
  name: string;
  link: string;
  icon: IconComponent;
}

export interface Skill {
  label: string;
  color: string;
  icon: IconComponent;
}

export type SkillGroup = 'frontend' | 'backend' | 'cloud' | 'ai';

export interface Project {
  title: string;
  desc: string;
  github: string;
  /** The running app. Leave empty to hide the button. */
  live: string;
  technologies: string[];
  preview: 'editor' | 'vault';
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  url: string;
  inProgress: boolean;
}

/** Text written in each language. English is required; the others fall back to it. */
export type Localized = { en: string } & Partial<Record<Language, string>>;

export const inLanguage = (text: Localized, language: Language) => text[language] ?? text.en;

export interface ExperienceStep {
  title: Localized;
  tag: Localized;
  text: Localized;
}

export interface Experience {
  company: string;
  /** Short name on the folder tab. */
  tab: string;
  years: Localized;
  meta: Localized;
  steps: ExperienceStep[];
}

const withIcon = <T extends { icon?: string }>(item: T) => ({
  ...item,
  icon: getIcon(item.icon),
});

export const socialLinks: SocialLink[] = socialsJson.map(withIcon);

export const skillGroups: SkillGroup[] = ['frontend', 'backend', 'cloud', 'ai'];

export const skills: Record<SkillGroup, Skill[]> = {
  frontend: skillsJson.frontend.map(withIcon),
  backend: skillsJson.backend.map(withIcon),
  cloud: skillsJson.cloud.map(withIcon),
  ai: skillsJson.ai.map(withIcon),
};

export const projects = projectsJson as Project[];

export const certifications: Certification[] = certificationsJson;

// Newest job first. Each job gets its own folder tab.
export const experience: Experience[] = experienceJson;

export const findSocial = (name: string) => socialLinks.find((link) => link.name === name);
