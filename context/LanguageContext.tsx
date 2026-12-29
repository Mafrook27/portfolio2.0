import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'de' | 'ar';

export interface TranslationDictionary {
  // Navigation
  about: string;
  skills: string;
  experience: string;
  projects: string;
  milestones: string;
  getInTouch: string;
  resume: string;
  prompts: string;
  blog: string;
  search: string;
  menu: string;
  language: string;
  
  // Hero
  greeting: string;
  availableForWork: string;
  heroSub: string;
  viewProjects: string;
  downloadCV: string;
  roles: string[];

  // About
  aboutPretitle: string;
  aboutTitle: string;
  aboutBio: string;
  locationLabel: string;
  locationValue: string;
  educationLabel: string;
  educationValue: string;
  emailCopied: string;
  copyEmail: string;
  expYears: string;
  expLabel: string;

  // About Cards
  card1Title: string;
  card1Desc: string;
  card2Title: string;
  card2Desc: string;
  card3Title: string;
  card3Desc: string;

  // Skills
  skillsPretitle: string;
  skillsTitle: string;
  skillsDescLanguages: string;
  skillsDescFrameworks: string;
  skillsDescDatabases: string;
  skillsDescTools: string;
  skillsDescDevOps: string;
  skillsDescAI: string;

  // Experience
  expPretitle: string;
  expTitle: string;
  expPresent: string;

  // Projects
  projectsPretitle: string;
  projectsTitle: string;
  viewCode: string;

  // Milestones
  milestonesPretitle: string;
  milestonesTitle: string;
  verifyLabel: string;

  // Footer
  footerHeading: string;
  footerSub: string;
  rightsReserved: string;
  backToTop: string;
}

const translations: Record<Language, TranslationDictionary> = {
  en: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    milestones: "Milestones",
    getInTouch: "Get in Touch",
    resume: "Resume",
    prompts: "Prompts",
    blog: "Blog",
    search: "Search",
    menu: "Menu",
    language: "Language",

    greeting: "Hi, I am",
    availableForWork: "Available for fullstack opportunities",
    heroSub: "Crafting highly-polished fullstack web apps, balancing backend performance with pixel-perfect responsive frontends.",
    viewProjects: "View Projects",
    downloadCV: "Download CV",
    roles: ["Full-Stack Engineer", "React · Node.js · TypeScript", "APIs & Real-time Chat", "AWS & Monitoring"],

    aboutPretitle: "chapter 1 · who I am",
    aboutTitle: "About Me",
    aboutBio: "I'm Mafrook, a full-stack developer from Tamil Nadu, India. At work I look after the live chat and text messages (SMS) that customers of a fintech company use, from building new features to keeping them running. I'm also helping rebuild the main product on a newer, faster setup. What I enjoy most: finding out why something is slow or broken, and fixing it so it stays fixed.",
    locationLabel: "Location",
    locationValue: "Mayiladuthurai, Tamilnadu, India",
    educationLabel: "Education",
    educationValue: "B.E. - Computer Science & Engineering (GPA: 8.0/10)",
    emailCopied: "Email Copied!",
    copyEmail: "Copy Contact Email",
    expYears: "Years",
    expLabel: "Practical Industry Experience",

    card1Title: "Customer messaging",
    card1Desc: "I run the customer chat and text messages end to end: about 67,000 texts and 4,800 chat messages a month.",
    card2Title: "Rebuilding the product",
    card2Desc: "Building dashboards, forms and an email-template editor as the team moves the main product to React.",
    card3Title: "Keeping it running",
    card3Desc: "Health dashboards for the servers, plus the security basics: secure logins, input checks and rate limits.",

    skillsPretitle: "chapter 2 · my toolbox",
    skillsTitle: "Skills",
    skillsDescLanguages: "Core programming languages for building secure, performant applications.",
    skillsDescFrameworks: "Modern libraries and systems for interactive interfaces and backend logic.",
    skillsDescDatabases: "Data stores and caching layers for persistent, high-throughput applications.",
    skillsDescTools: "Essential development environments and API workflow tooling.",
    skillsDescDevOps: "Pipelines, containers, cloud hosting, and monitoring for shipping reliable software.",
    skillsDescAI: "Leveraging advanced LLMs and precision prompting to accelerate software development.",

    expPretitle: "chapter 3 · where I've worked",
    expTitle: "Experience",
    expPresent: "Present",

    projectsPretitle: "chapter 5 · things I've built",
    projectsTitle: "Projects",
    viewCode: "View Code",

    milestonesPretitle: "chapter 7 · what I've studied",
    milestonesTitle: "Certifications",
    verifyLabel: "Verify Certificate",

    footerHeading: "Have a project or a role in mind?",
    footerSub: "Open to full-time full-stack, DevOps and AI FDE roles, and white-label work for agencies.",
    rightsReserved: "All rights reserved.",
    backToTop: "Back to top",
  },
  de: {
    about: "Über mich",
    skills: "Fähigkeiten",
    experience: "Erfahrung",
    projects: "Projekte",
    milestones: "Zertifikate",
    getInTouch: "Kontaktieren",
    resume: "Lebenslauf",
    prompts: "Prompts",
    blog: "Blog",
    search: "Suche",
    menu: "Menü",
    language: "Sprache",

    greeting: "Hallo, ich bin",
    availableForWork: "Verfügbar für Fullstack-Positionen",
    heroSub: "Entwicklung hochgradig optimierter Fullstack-Webanwendungen, die Backend-Performance mit pixelgenauen, responsiven Frontends verbinden.",
    viewProjects: "Projekte ansehen",
    downloadCV: "Lebenslauf laden",
    roles: ["UI-Ingenieur", "Fullstack-Ingenieur", "Backend-Entwickler", "Frontend-Entwickler"],

    aboutPretitle: "Einführung",
    aboutTitle: "Über mich",
    aboutBio: "Hi! Ich bin Mafrook, Full-Stack-Entwickler aus Tamil Nadu, Indien. Im Alltag arbeite ich an einer produktiven Kreditverwaltungsplattform: Screens von Angular nach React migrieren, den Echtzeit-Chat samt Twilio-Messaging verantworten, Node.js / Express-APIs schreiben und das Monitoring aufsetzen, das die Server stabil hält. Ich mag die unspektakulären Teile: herausfinden, warum etwas langsam ist, und es zuverlässig machen.",
    locationLabel: "Standort",
    locationValue: "Mayiladuthurai, Tamilnadu, Indien",
    educationLabel: "Ausbildung",
    educationValue: "B.E. - Informatik & Softwaretechnik (GPA: 8.0/10)",
    emailCopied: "E-Mail kopiert!",
    copyEmail: "E-Mail kopieren",
    expYears: "Jahre",
    expLabel: "Praktische Industrieerfahrung",

    card1Title: "Angular → React",
    card1Desc: "Dashboards, Formulare, Workflow-Screens und ein Template-Editor im Canvas-Stil beim teamweiten Umstieg von Angular 9 auf React 18.",
    card2Title: "Echtzeit-Chat & SMS",
    card2Desc: "Verantwortung für die Chat-App und ihr Twilio-Messaging: Redesign, Performance-Fixes und laufende Wartung.",
    card3Title: "Deployments & Monitoring",
    card3Desc: "Prometheus + Grafana für Chat- und SMS-Server eingerichtet; Deployments auf AWS EC2 und DigitalOcean mit Docker.",

    skillsPretitle: "Expertise",
    skillsTitle: "Fähigkeiten",
    skillsDescLanguages: "Kernsprachen für die Entwicklung sicherer und performanter Anwendungen.",
    skillsDescFrameworks: "Moderne Bibliotheken und Systeme für interaktive Frontends und Backends.",
    skillsDescDatabases: "Datenbanken und Caching-Schichten für persistente, hochperformante Anwendungen.",
    skillsDescTools: "Wesentliche Entwicklungsumgebungen und API-Workflow-Werkzeuge.",
    skillsDescDevOps: "Pipelines, Container, Cloud-Hosting und Monitoring für zuverlässige Software.",
    skillsDescAI: "Nutzung von LLMs und präzisem Prompt-Engineering zur Entwicklungsbeschleunigung.",

    expPretitle: "Verlauf",
    expTitle: "Erfahrung",
    expPresent: "Heute",

    projectsPretitle: "Portfolio",
    projectsTitle: "Projekte",
    viewCode: "Code anzeigen",

    milestonesPretitle: "Nachweise",
    milestonesTitle: "Zertifizierungen",
    verifyLabel: "Zertifikat prüfen",

    footerHeading: "Lassen Sie uns etwas Herausragendes bauen.",
    footerSub: "Offen für innovative Fullstack-Rollen und fortschrittliche React- oder Node-Systemarchitektur.",
    rightsReserved: "Alle Rechte vorbehalten.",
    backToTop: "Nach oben",
  },
  ar: {
    about: "حول",
    skills: "المهارات",
    experience: "الخبرة",
    projects: "المشاريع",
    milestones: "الشهادات",
    getInTouch: "تواصل معي",
    resume: "السيرة الذاتية",
    prompts: "الأوامر",
    blog: "المدونة",
    search: "بحث",
    menu: "القائمة",
    language: "اللغة",

    greeting: "مرحباً، أنا",
    availableForWork: "متاح لفرص تطوير فول ستاك",
    heroSub: "أقوم ببناء تطبيقات ويب متكاملة (Fullstack) مصقولة للغاية، مع الموازنة بين أداء الواجهة الخلفية وجمال الواجهة الأمامية المتجاوبة.",
    viewProjects: "عرض المشاريع",
    downloadCV: "تحميل السيرة الذاتية",
    roles: ["مهندس واجهات", "مهندس فول ستاك", "مطور باك إند", "مطور فرونت إند"],

    aboutPretitle: "مقدمة",
    aboutTitle: "من أنا",
    aboutBio: "أهلاً! أنا مفروق، مطور ويب متكامل (Full-Stack) من تاميل نادو في الهند. أعمل يومياً على منصة لإدارة القروض قيد الإنتاج: أنقل الشاشات من Angular إلى React، وأتولى المحادثة الفورية ورسائل Twilio، وأكتب واجهات Node.js / Express، وأعدّ المراقبة التي تبقي الخوادم مستقرة. أحب الأجزاء غير اللامعة: معرفة سبب البطء وجعل النظام موثوقاً.",
    locationLabel: "الموقع",
    locationValue: "ماييلادوثوراي، تاميل نادو، الهند",
    educationLabel: "التعليم",
    educationValue: "بكالوريوس - هندسة علوم الحاسب (معدل: 8.0/10)",
    emailCopied: "تم نسخ البريد الإلكتروني!",
    copyEmail: "نسخ البريد الإلكتروني",
    expYears: "سنوات",
    expLabel: "الخبرة العملية في الصناعة",

    card1Title: "من Angular إلى React",
    card1Desc: "بناء لوحات تحكم ونماذج وشاشات سير عمل ومحرر قوالب بأسلوب الكانفاس ضمن انتقال الفريق من Angular 9 إلى React 18.",
    card2Title: "محادثة فورية ورسائل SMS",
    card2Desc: "أتولى تطبيق المحادثة ورسائل Twilio بالكامل: إعادة التصميم، تحسين الأداء والصيانة اليومية.",
    card3Title: "النشر والمراقبة",
    card3Desc: "إعداد Prometheus و Grafana لخوادم المحادثة والرسائل، والنشر على AWS EC2 و DigitalOcean باستخدام Docker.",

    skillsPretitle: "الخبرة الكلية",
    skillsTitle: "المهارات المهنية",
    skillsDescLanguages: "لغات البرمجة الأساسية لبناء تطبيقات ويب آمنة وعالية الأداء.",
    skillsDescFrameworks: "أطر عمل وأنظمة حديثة لتطوير واجهات تفاعلية ومنطق برمجية متقدم.",
    skillsDescDatabases: "قواعد بيانات وطبقات تخزين مؤقت لتطبيقات مستقرة وعالية الأداء.",
    skillsDescTools: "أدوات التطوير الأساسية وأدوات اختبار واجهات برمجة التطبيقات.",
    skillsDescDevOps: "خطوط أنابيب النشر، الحاويات، الاستضافة السحابية، والمراقبة لبرمجيات موثوقة.",
    skillsDescAI: "تسخير النماذج اللغوية الكبيرة وهندسة الأوامر لتسريع وتيرة التطوير.",

    expPretitle: "السيرة المهنية",
    expTitle: "الخبرة العملية",
    expPresent: "حتى الآن",

    projectsPretitle: "معرض الأعمال",
    projectsTitle: "المشاريع",
    viewCode: "عرض الكود",

    milestonesPretitle: "الإنجازات",
    milestonesTitle: "الشهادات المعتمدة",
    verifyLabel: "التحقق من الشهادة",

    footerHeading: "دعنا نصنع شيئاً استثنائياً معاً.",
    footerSub: "متاح للعمل في أدوار فول ستاك مبتكرة وبناء بنية أنظمة React أو Node متقدمة.",
    rightsReserved: "جميع الحقوق محفوظة.",
    backToTop: "الرجوع للأعلى",
  }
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
    return (saved === 'en' || saved === 'de' || saved === 'ar') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('portfolio-lang', lang);
  };

  useEffect(() => {
    // Dynamically update page dir and lang attributes for optimal SEO and RTL rendering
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
