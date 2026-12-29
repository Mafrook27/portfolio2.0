import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'de' | 'ar';

export const languages: Language[] = ['en', 'de', 'ar'];

// Words used across the site: navigation, menu and footer.
// Text for the home page sections lives in features/home/homeCopy.ts.
export interface TranslationDictionary {
  about: string;
  skills: string;
  work: string;
  projects: string;
  contact: string;
  resume: string;
  prompts: string;
  blog: string;
  search: string;
  menu: string;
  language: string;
  openMenu: string;
  closeMenu: string;
  viewResume: string;
  downloadResume: string;
}

const translations: Record<Language, TranslationDictionary> = {
  en: {
    about: 'About',
    skills: 'Skills',
    work: 'Work',
    projects: 'Projects',
    contact: 'Contact',
    resume: 'Resume',
    prompts: 'Prompts',
    blog: 'Blog',
    search: 'Search',
    menu: 'Menu',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    viewResume: 'View',
    downloadResume: 'PDF',
  },
  de: {
    about: 'Über mich',
    skills: 'Fähigkeiten',
    work: 'Erfahrung',
    projects: 'Projekte',
    contact: 'Kontakt',
    resume: 'Lebenslauf',
    prompts: 'Prompts',
    blog: 'Blog',
    search: 'Suche',
    menu: 'Menü',
    language: 'Sprache',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    viewResume: 'Ansehen',
    downloadResume: 'PDF',
  },
  ar: {
    about: 'عنّي',
    skills: 'المهارات',
    work: 'الخبرة',
    projects: 'المشاريع',
    contact: 'تواصل',
    resume: 'السيرة الذاتية',
    prompts: 'الأوامر',
    blog: 'المدونة',
    search: 'بحث',
    menu: 'القائمة',
    language: 'اللغة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    viewResume: 'عرض',
    downloadResume: 'PDF',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio-lang');
    return saved === 'en' || saved === 'de' || saved === 'ar' ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('portfolio-lang', lang);
  };

  useEffect(() => {
    // Keep the page's lang and direction in step, for search engines and right-to-left Arabic
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = translations[language];
  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
