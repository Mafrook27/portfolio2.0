// Copy for the hiring-focused sections (Case Notes, Work With Me, Contact).
// Kept apart from LanguageContext so these sections can be edited in one place.
// Every claim here comes from the resume — no invented clients or metrics.
import type { Language } from '../../context/LanguageContext';

export const CONTACT_EMAIL = 'mafrooktkc@gmail.com';
export const WHATSAPP_LINK = 'https://wa.me/918925661541';
export const LINKEDIN_LINK = 'https://www.linkedin.com/in/k-mafrook/';

export interface CaseNote {
  title: string;
  problem: string;
  fix: string;
  result: string;
  stack: string[];
}

export interface HireCopy {
  availability: string;
  timezone: string;
  workWithMeCta: string;
  navWork: string;
  navContact: string;

  caseTitle: string;
  casePretitle: string;
  workPretitle: string;
  contactPretitle: string;
  caseIntro: string;
  caseLabels: { problem: string; fix: string; result: string };
  caseNote: string;
  cases: CaseNote[];

  workTitle: string;
  agencyTitle: string;
  agencyIntro: string;
  agencyServices: string[];
  agencyHowTitle: string;
  agencyHow: string[];
  agencyCta: string;
  agencySubject: string;

  hiringTitle: string;
  hiringIntro: string;
  hiringRoles: string[];
  hiringPoints: (expLabel: string) => string[];
  hiringCta: string;

  contactTitle: string;
  contactHeading: string;
  contactSub: string;
  emailLabel: string;
  copyEmail: string;
  copied: string;
  whatsappLabel: string;
  linkedinLabel: string;
  resumeLabel: string;
}

const en: HireCopy = {
  availability: 'Open to full-time roles & white-label projects',
  timezone: 'India · IST (UTC+5:30)',
  workWithMeCta: 'Work with me',
  navWork: 'Work with me',
  navContact: 'Contact',

  caseTitle: 'Case Notes',
  casePretitle: 'chapter 4 · problems I\'ve solved',
  workPretitle: 'chapter 6 · how we can work together',
  contactPretitle: 'the end · say hello',
  caseIntro: 'Three real problems from my day job, in plain words.',
  caseLabels: { problem: 'The problem', fix: 'What I did', result: 'What changed' },
  caseNote: 'Company and client details left out on purpose.',
  cases: [
    {
      title: 'The chat slowed down when it got busy',
      problem: 'When lots of messages came in at once, the chat screen lagged for customers and support staff.',
      fix: 'Found that the screen redrew everything for every new message, and changed it to update only what changed.',
      result: 'The chat stays smooth on busy days.',
      stack: ['React', 'Node.js', 'Twilio'],
    },
    {
      title: 'Adding the chat took manual work',
      problem: 'Every time another part of the product needed the chat, someone had to wire it in by hand.',
      fix: 'Rebuilt the chat as a self-contained widget that plugs straight in.',
      result: 'Other teams now add it themselves, with no extra setup.',
      stack: ['React', 'TypeScript'],
    },
    {
      title: 'No way to see if the servers were healthy',
      problem: 'The chat and SMS servers had no clear view of how they were doing.',
      fix: 'Set up health dashboards for both servers.',
      result: 'The team can see problems on a dashboard, instead of hearing about them from users.',
      stack: ['Prometheus', 'Grafana', 'AWS'],
    },
  ],

  workTitle: 'Work With Me',
  agencyTitle: 'For agencies',
  agencyIntro: 'Need an extra developer on a client project? I build under your name, and your client only deals with you.',
  agencyServices: [
    'Web app screens and dashboards, built from your designs',
    'The back end: logins, data and connections to other services like SMS or email',
    'Fixing or finishing an app that is stuck: bugs, slow pages, messy code',
    'Putting it live on the cloud, and keeping an eye on it',
  ],
  agencyHowTitle: 'How I work',
  agencyHow: [
    'Your brand, your client',
    'Clear scope and price before I start',
    'Short written updates as I go',
  ],
  agencyCta: 'Send me a brief',
  agencySubject: 'White-label project',

  hiringTitle: 'For hiring teams',
  hiringIntro: 'I\'m looking for my next full-time role.',
  hiringRoles: ['Full-Stack Engineer', 'DevOps Engineer', 'AI Forward Deployed Engineer'],
  hiringPoints: (expLabel) => [
    `${expLabel} of hands-on work, most of it on a live fintech product`,
    'I work across the whole app: screens, servers, data and deploys',
    'Remote, hybrid or on-site',
  ],
  hiringCta: 'View resume',

  contactTitle: 'Get in Touch',
  contactHeading: 'Have a project or a role in mind?',
  contactSub: 'Email is the quickest way to reach me. WhatsApp works too.',
  emailLabel: 'Email',
  copyEmail: 'Copy email',
  copied: 'Copied!',
  whatsappLabel: 'WhatsApp',
  linkedinLabel: 'LinkedIn',
  resumeLabel: 'Resume (PDF)',
};

const de: HireCopy = {
  availability: 'Offen für Festanstellungen & White-Label-Projekte',
  timezone: 'Indien · IST (UTC+5:30)',
  workWithMeCta: 'Zusammenarbeiten',
  navWork: 'Zusammenarbeit',
  navContact: 'Kontakt',

  caseTitle: 'Fallnotizen',
  casePretitle: 'Kapitel 4 · gelöste Probleme',
  workPretitle: 'Kapitel 6 · Zusammenarbeit',
  contactPretitle: 'zum Schluss · sag hallo',
  caseIntro: 'Drei Probleme aus dem Produktivbetrieb — was falsch war, was ich geändert habe und was es gelöst hat.',
  caseLabels: { problem: 'Problem', fix: 'Was ich tat', result: 'Ergebnis' },
  caseNote: 'Firmen- und Kundendetails bewusst weggelassen.',
  cases: [
    {
      title: 'Chat, der unter Last ruckelte',
      problem: 'Der Chat wurde langsam und ruckelte, sobald viele Nachrichten eingingen.',
      fix: 'Ursache: die gesamte Ansicht renderte bei jeder Nachricht neu. Ich habe umgebaut, wie der Chat Daten lädt und aktualisiert.',
      result: 'Der Chat bleibt auch bei hohem Nachrichtenaufkommen reaktionsschnell.',
      stack: ['React', 'Node.js', 'Twilio'],
    },
    {
      title: 'Ein Embed, das Teams manuell verdrahten mussten',
      problem: 'Der Chat war eng an das CRM gekoppelt; jede Einbindung brauchte manuelle Verdrahtung.',
      fix: 'Neu gebaut als eigenständiges Plug-and-Play-Widget.',
      result: 'Andere Teams binden das Widget ohne Integrationsaufwand ein.',
      stack: ['React', 'TypeScript'],
    },
    {
      title: 'Kein Einblick in die Server-Gesundheit',
      problem: 'SMS- und Chat-Server liefen ohne klares Bild von App- und Server-Zustand.',
      fix: 'Monitoring mit Prometheus und Grafana für beide Server eingerichtet.',
      result: 'App- und Server-Zustand sind auf Dashboards sichtbar.',
      stack: ['Prometheus', 'Grafana', 'AWS'],
    },
  ],

  workTitle: 'Zusammenarbeit',
  agencyTitle: 'Für Agenturen',
  agencyIntro: 'White-Label-Entwicklung mit React und Node.js für Studios, die einen zusätzlichen Entwickler brauchen — unter Ihrer Marke.',
  agencyServices: [
    'Individuelle React-Frontends und Dashboards nach Ihrem Design',
    'Node.js / Express-APIs, Auth, Webhooks und Integrationen (inkl. Twilio SMS)',
    'Bestehende React- / Node-Apps reparieren oder fertigstellen',
    'Deployments und Monitoring auf AWS oder DigitalOcean',
  ],
  agencyHowTitle: 'So arbeite ich',
  agencyHow: [
    'Ihre Marke, Ihr Kunde — ich bleibe im Hintergrund',
    'Umfang und Angebot vor Projektstart vereinbart',
    'Code in Ihrem Repo, mit schriftlichen Updates',
  ],
  agencyCta: 'Briefing senden',
  agencySubject: 'White-Label-Projekt',

  hiringTitle: 'Für Recruiter',
  hiringIntro: 'Auf der Suche nach meiner nächsten Festanstellung.',
  hiringRoles: ['Full-Stack Engineer', 'DevOps Engineer', 'AI Forward Deployed Engineer'],
  hiringPoints: (expLabel) => [
    `${expLabel} Entwicklung und Betrieb einer produktiven React + Node.js-Plattform`,
    'Sicher im ganzen Stack: UI, APIs, Daten, Deployments und Monitoring',
    'Remote, hybrid oder vor Ort',
  ],
  hiringCta: 'Lebenslauf ansehen',

  contactTitle: 'Kontakt',
  contactHeading: 'Ein Projekt oder eine Stelle im Kopf?',
  contactSub: 'Per E-Mail erreichen Sie mich am schnellsten. WhatsApp geht auch.',
  emailLabel: 'E-Mail',
  copyEmail: 'E-Mail kopieren',
  copied: 'Kopiert!',
  whatsappLabel: 'WhatsApp',
  linkedinLabel: 'LinkedIn',
  resumeLabel: 'Lebenslauf (PDF)',
};

const ar: HireCopy = {
  availability: 'متاح للوظائف بدوام كامل ومشاريع الوكالات',
  timezone: 'الهند · IST (UTC+5:30)',
  workWithMeCta: 'لنعمل معاً',
  navWork: 'لنعمل معاً',
  navContact: 'تواصل',

  caseTitle: 'ملاحظات من العمل',
  casePretitle: 'الفصل ٤ · مشكلات حللتها',
  workPretitle: 'الفصل ٦ · كيف نعمل معاً',
  contactPretitle: 'الختام · قل مرحباً',
  caseIntro: 'ثلاث مشكلات من بيئة الإنتاج: ما الخطأ، وما الذي غيّرته، وما الذي أصلحه.',
  caseLabels: { problem: 'المشكلة', fix: 'ما فعلته', result: 'النتيجة' },
  caseNote: 'أُغفلت تفاصيل الشركة والعملاء عمداً.',
  cases: [
    {
      title: 'محادثة تتباطأ تحت الضغط',
      problem: 'كانت شاشة المحادثة تتباطأ عند ارتفاع عدد الرسائل.',
      fix: 'السبب إعادة رسم الواجهة كاملة مع كل رسالة، فأعدت بناء طريقة جلب البيانات وتحديثها.',
      result: 'تبقى المحادثة سريعة الاستجابة حتى مع كثافة الرسائل.',
      stack: ['React', 'Node.js', 'Twilio'],
    },
    {
      title: 'تضمين يحتاج ربطاً يدوياً',
      problem: 'كانت المحادثة مرتبطة بنظام CRM بإحكام، وكل استخدام لها يتطلب ربطاً يدوياً.',
      fix: 'أعدت بناءها كأداة مستقلة جاهزة للتركيب.',
      result: 'تضيفها الفرق الأخرى دون عبء تكامل.',
      stack: ['React', 'TypeScript'],
    },
    {
      title: 'لا رؤية لحالة الخوادم',
      problem: 'كانت خوادم الرسائل والمحادثة تعمل دون صورة واضحة عن حالتها.',
      fix: 'أعددت المراقبة باستخدام Prometheus و Grafana للخادمين.',
      result: 'أصبحت حالة التطبيق والخوادم ظاهرة على لوحات المتابعة.',
      stack: ['Prometheus', 'Grafana', 'AWS'],
    },
  ],

  workTitle: 'لنعمل معاً',
  agencyTitle: 'للوكالات',
  agencyIntro: 'تطوير React و Node.js باسم وكالتك للاستوديوهات التي تحتاج مطوراً إضافياً في مشروع.',
  agencyServices: [
    'واجهات React ولوحات تحكم مخصصة من تصميمك',
    'واجهات Node.js / Express، المصادقة، Webhooks والتكاملات (بما فيها Twilio SMS)',
    'إصلاح أو إكمال تطبيق React / Node قائم',
    'النشر والمراقبة على AWS أو DigitalOcean',
  ],
  agencyHowTitle: 'طريقة عملي',
  agencyHow: [
    'علامتك وعميلك، وأنا خلف الكواليس',
    'نتفق على النطاق والسعر قبل البدء',
    'الكود في مستودعك مع تحديثات مكتوبة',
  ],
  agencyCta: 'أرسل لي التفاصيل',
  agencySubject: 'White-label project',

  hiringTitle: 'لفرق التوظيف',
  hiringIntro: 'أبحث عن وظيفتي التالية بدوام كامل.',
  hiringRoles: ['Full-Stack Engineer', 'DevOps Engineer', 'AI Forward Deployed Engineer'],
  hiringPoints: (expLabel) => [
    `${expLabel} في بناء وصيانة منصة React + Node.js قيد الإنتاج`,
    'خبرة عبر كامل المنظومة: الواجهة، الـ APIs، البيانات، النشر والمراقبة',
    'عن بُعد، هجين أو من المكتب',
  ],
  hiringCta: 'عرض السيرة الذاتية',

  contactTitle: 'تواصل معي',
  contactHeading: 'لديك مشروع أو وظيفة؟',
  contactSub: 'البريد الإلكتروني أسرع وسيلة للوصول إليّ، وواتساب أيضاً.',
  emailLabel: 'البريد',
  copyEmail: 'نسخ البريد',
  copied: 'تم النسخ!',
  whatsappLabel: 'واتساب',
  linkedinLabel: 'لينكدإن',
  resumeLabel: 'السيرة الذاتية (PDF)',
};

const copy: Record<Language, HireCopy> = { en, de, ar };

export const getHireCopy = (language: Language): HireCopy => copy[language] ?? en;
