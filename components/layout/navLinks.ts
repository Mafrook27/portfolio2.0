import type { TranslationDictionary } from '../../context/LanguageContext';

export interface NavLink {
  label: string;
  /** A section of the home page (#about) or a page of its own (/blog). */
  kind: 'section' | 'page';
  target: string;
}

// The same links, in the same order, for the desktop bar and the phone menu.
export const getNavLinks = (t: TranslationDictionary): NavLink[] => [
  { label: t.about, kind: 'section', target: '#about' },
  { label: t.skills, kind: 'section', target: '#skills' },
  { label: t.work, kind: 'section', target: '#experience' },
  { label: t.projects, kind: 'section', target: '#projects' },
  { label: t.blog, kind: 'page', target: '/blog' },
  { label: t.prompts, kind: 'page', target: '/prompts' },
  { label: t.contact, kind: 'section', target: '#contact' },
];

// A section link from another page goes back to the home page first.
export const sectionHref = (target: string, onHome: boolean) => (onHome ? target : `/${target}`);
