// Text for the home page sections, in English, German and Arabic.
// Every line describes his own work; no client names, counts or made-up results.
import type { Language } from '../../context/LanguageContext';

export interface TimelineStep {
  title: string;
  tag: string;
  text: string;
}

export interface JobCopy {
  company: string;
  tab: string;
  years: string;
  meta: string;
  steps: TimelineStep[];
}

export interface ServiceCopy {
  ask: string;
  code: string;
  reply: string;
}

export interface ProjectCopy {
  title: string;
  lines: [string, string];
}

export interface HomeCopy {
  hello: string;
  headlineTop: string;
  headlineBottom: string;
  workWithMe: string;
  resume: string;
  photoCaption: string;

  aboutKicker: string;
  aboutTitle: string;
  aboutText: string;

  skillsKicker: string;
  skillsTitle: string;
  skillLines: Record<'frontend' | 'backend' | 'cloud' | 'ai', { label: string; line: string }>;

  experienceKicker: string;
  experienceTitle: string;
  nextOne: string;
  nextPage: string;
  startAgain: string;
  jobs: JobCopy[];

  servicesKicker: string;
  servicesTitle: string;
  services: ServiceCopy[];
  servicesButton: string;
  servicesNote: string;

  projectsKicker: string;
  projectsTitle: string;
  projects: ProjectCopy[];
  viewCode: string;
  viewLive: string;

  certsKicker: string;
  certsTitle: string;
  inProgress: string;

  contactKicker: string;
  contactTitle: string;
  contactHeading: string;
  contactSub: string;
  buildingLabel: string;
  buildingText: string;
  hiringLabel: string;
  hiringText: string;
  letterHello: string;
  letterTitle: string;
  letterSub: string;
  envelopeTo: string;

  thanks: string;
  coffee: string;
}

const en: HomeCopy = {
  hello: "hi, I'm Mafrook",
  headlineTop: 'I build it,',
  headlineBottom: 'and keep it running.',
  workWithMe: 'Work with me',
  resume: 'Resume',
  photoCaption: "it's me, mafrook",

  aboutKicker: 'chapter 1 · about me',
  aboutTitle: "Give me a problem, and I'll own it.",
  aboutText:
    "From the first spec to the server it runs on, I take it all the way, and I stay with it after it goes live. You won't have to chase me for updates. You'll hear from me first.",

  skillsKicker: 'chapter 2 · my toolbox',
  skillsTitle: 'Skills',
  skillLines: {
    frontend: { label: 'Frontend', line: 'The part people touch.' },
    backend: { label: 'Backend', line: 'The part nobody notices, until it breaks.' },
    cloud: { label: 'Cloud and DevOps', line: 'The part that stays awake at night.' },
    ai: { label: 'AI-assisted coding', line: 'Spec first. Code second.' },
  },

  experienceKicker: "chapter 3 · where I've worked",
  experienceTitle: 'Experience',
  nextOne: '+ next one',
  nextPage: 'tap for the next page →',
  startAgain: 'tap to start again ↻',
  jobs: [
    {
      company: 'Statlight Software Solutions',
      tab: 'Statlight',
      years: '2025 – now',
      meta: 'Junior Software Engineer · Bengaluru, hybrid · Jun 2025 – now',
      steps: [
        {
          title: 'Trainee',
          tag: 'The first three months',
          text: 'I started as a trainee on the loan management and onboarding platform the company builds for lending businesses.',
        },
        {
          title: 'Junior Software Engineer',
          tag: 'From month four',
          text: 'I moved up to junior software engineer and began taking modules from the first requirement through to delivery.',
        },
        {
          title: 'Angular 9 to React 18',
          tag: 'Frontend',
          text: "I'm part of the team moving the platform from Angular 9 to React 18. I build dashboards, forms, workflow screens and a template editor, and use React Query to keep each screen in step with the server.",
        },
        {
          title: 'Chat and SMS, end to end',
          tag: 'Communication',
          text: 'I handle the chat app, the chat server and the SMS server: new features, fixes and support. I rebuilt the chat as a plug-in widget other teams add without extra wiring, and fixed lag on busy days by updating only what changes on screen.',
        },
        {
          title: 'APIs and access',
          tag: 'Backend',
          text: 'I build Node.js and Express APIs with secure sign-in and role-based access, backed by MongoDB.',
        },
        {
          title: 'Hosting, releases and monitoring',
          tag: 'Operations',
          text: 'I run these services on DigitalOcean virtual machines, handle the deployments, and trace and fix incidents after a release. A central Prometheus and Grafana dashboard shows the health of the chat and SMS servers.',
        },
      ],
    },
    {
      company: 'a1ideaz',
      tab: 'a1ideaz',
      years: '2024 – 25',
      meta: 'Technical Trainer & Freelance Developer · Mayiladuthurai · Oct 2024 – Feb 2025',
      steps: [
        {
          title: 'Technical trainer',
          tag: 'Teaching',
          text: 'I taught students JavaScript and full-stack basics: building CRUD apps, sign-in flows and REST APIs.',
        },
        {
          title: 'Freelance developer',
          tag: 'Client work',
          text: 'I also took on freelance development work for business clients.',
        },
      ],
    },
  ],

  servicesKicker: 'for your project',
  servicesTitle: 'What I can do for you',
  services: [
    {
      ask: 'I have a design, but no app.',
      code: 'build(yourDesign)',
      reply: "I'll build it, screen by screen.",
    },
    {
      ask: 'It has to work with other services.',
      code: 'connect(apis)',
      reply: "I'll connect the dots: third-party integrations.",
    },
    {
      ask: "It's slow, and stuck halfway.",
      code: 'fix(slowApp)',
      reply: "I'll find what's holding it back, and get it moving.",
    },
    { ask: "It's ready. Now what?", code: 'run(yourApp)', reply: "I'll put it live, and keep an eye on it." },
  ],
  servicesButton: 'Tell me about your project',
  servicesNote: 'no forms, just one email',

  projectsKicker: "chapter 4 · what I've built",
  projectsTitle: 'Projects',
  projects: [
    {
      title: 'HTML Form Editor',
      lines: [
        'A drag-and-drop canvas for building company documents and email templates.',
        'Built from scratch in React and TypeScript, with no page-builder package.',
      ],
    },
    {
      title: 'AccessVault',
      lines: [
        'A credential manager with Admin, Manager and Viewer roles.',
        'JWT sign-in, bcrypt hashing and an audit log, on Node.js and MongoDB.',
      ],
    },
  ],
  viewCode: 'View code',
  viewLive: 'Open the app',

  certsKicker: "chapter 5 · what I've studied",
  certsTitle: 'Certifications',
  inProgress: 'in progress',

  contactKicker: 'the end · say hello',
  contactTitle: 'Get in touch',
  contactHeading: 'Have a project\nor a role in mind?',
  contactSub: 'Email works best. WhatsApp is fine too.',
  buildingLabel: 'building something?',
  buildingText: 'Tell me what it is and when you need it.',
  hiringLabel: 'hiring?',
  hiringText: 'Send me the role and a little about the team.',
  letterHello: 'hi there,',
  letterTitle: 'Tell me a little about you and what you need.',
  letterSub: 'Email works best. WhatsApp is fine too.',
  envelopeTo: 'to: mafrook',

  thanks: 'thanks for dropping by!',
  coffee: 'coffee & code',
};

const de: HomeCopy = {
  hello: 'hi, ich bin Mafrook',
  headlineTop: 'Ich baue es,',
  headlineBottom: 'und halte es am Laufen.',
  workWithMe: 'Zusammenarbeiten',
  resume: 'Lebenslauf',
  photoCaption: 'das bin ich, mafrook',

  aboutKicker: 'Kapitel 1 · über mich',
  aboutTitle: 'Gib mir ein Problem, und ich übernehme es.',
  aboutText:
    'Von der ersten Spezifikation bis zum Server, auf dem es läuft, bringe ich es ganz ans Ziel und bleibe auch nach dem Livegang dran. Du musst mir nicht hinterherlaufen. Du hörst zuerst von mir.',

  skillsKicker: 'Kapitel 2 · mein Werkzeug',
  skillsTitle: 'Fähigkeiten',
  skillLines: {
    frontend: { label: 'Frontend', line: 'Der Teil, den man anfasst.' },
    backend: { label: 'Backend', line: 'Der Teil, den keiner bemerkt, bis er ausfällt.' },
    cloud: { label: 'Cloud und DevOps', line: 'Der Teil, der nachts wach bleibt.' },
    ai: { label: 'KI-gestütztes Coden', line: 'Erst die Spezifikation. Dann der Code.' },
  },

  experienceKicker: 'Kapitel 3 · wo ich gearbeitet habe',
  experienceTitle: 'Erfahrung',
  nextOne: '+ nächste',
  nextPage: 'tippen für die nächste Seite →',
  startAgain: 'tippen, um neu zu beginnen ↻',
  jobs: [
    {
      company: 'Statlight Software Solutions',
      tab: 'Statlight',
      years: '2025 – heute',
      meta: 'Junior Software Engineer · Bengaluru, hybrid · Juni 2025 – heute',
      steps: [
        {
          title: 'Trainee',
          tag: 'Die ersten drei Monate',
          text: 'Ich habe als Trainee an der Plattform für Kreditverwaltung und Onboarding angefangen, die das Unternehmen für Kreditanbieter baut.',
        },
        {
          title: 'Junior Software Engineer',
          tag: 'Ab dem vierten Monat',
          text: 'Ich wurde Junior Software Engineer und übernahm Module von der ersten Anforderung bis zur Auslieferung.',
        },
        {
          title: 'Angular 9 zu React 18',
          tag: 'Frontend',
          text: 'Ich gehöre zum Team, das die Plattform von Angular 9 auf React 18 umstellt. Ich baue Dashboards, Formulare, Workflow-Ansichten und einen Vorlagen-Editor und halte jede Ansicht mit React Query im Takt mit dem Server.',
        },
        {
          title: 'Chat und SMS, von Anfang bis Ende',
          tag: 'Kommunikation',
          text: 'Ich betreue die Chat-App, den Chat-Server und den SMS-Server: neue Funktionen, Fehlerbehebungen und Support. Ich habe den Chat als Plug-in-Widget neu gebaut, das andere Teams ohne Zusatzaufwand einbinden, und Verzögerungen an vollen Tagen behoben, indem nur noch aktualisiert wird, was sich ändert.',
        },
        {
          title: 'APIs und Zugriff',
          tag: 'Backend',
          text: 'Ich baue Node.js- und Express-APIs mit sicherer Anmeldung und rollenbasiertem Zugriff, gestützt auf MongoDB.',
        },
        {
          title: 'Hosting, Releases und Monitoring',
          tag: 'Betrieb',
          text: 'Ich betreibe diese Dienste auf virtuellen Maschinen bei DigitalOcean, kümmere mich um die Deployments und verfolge und behebe Störungen nach einem Release. Ein zentrales Prometheus- und Grafana-Dashboard zeigt den Zustand der Chat- und SMS-Server.',
        },
      ],
    },
    {
      company: 'a1ideaz',
      tab: 'a1ideaz',
      years: '2024 – 25',
      meta: 'Technischer Trainer & freiberuflicher Entwickler · Mayiladuthurai · Okt. 2024 – Feb. 2025',
      steps: [
        {
          title: 'Technischer Trainer',
          tag: 'Unterricht',
          text: 'Ich habe Studierenden JavaScript und Full-Stack-Grundlagen beigebracht: CRUD-Apps, Anmeldeabläufe und REST-APIs.',
        },
        {
          title: 'Freiberuflicher Entwickler',
          tag: 'Kundenarbeit',
          text: 'Außerdem habe ich freiberuflich Entwicklungsaufträge für Geschäftskunden übernommen.',
        },
      ],
    },
  ],

  servicesKicker: 'für dein Projekt',
  servicesTitle: 'Was ich für dich tun kann',
  services: [
    {
      ask: 'Ich habe ein Design, aber keine App.',
      code: 'build(yourDesign)',
      reply: 'Ich baue sie, Ansicht für Ansicht.',
    },
    {
      ask: 'Es muss mit anderen Diensten zusammenspielen.',
      code: 'connect(apis)',
      reply: 'Ich verbinde die Punkte: Integrationen von Drittanbietern.',
    },
    {
      ask: 'Es ist langsam und hängt fest.',
      code: 'fix(slowApp)',
      reply: 'Ich finde, was es bremst, und bringe es in Gang.',
    },
    {
      ask: 'Es ist fertig. Und jetzt?',
      code: 'run(yourApp)',
      reply: 'Ich bringe es live und behalte es im Blick.',
    },
  ],
  servicesButton: 'Erzähl mir von deinem Projekt',
  servicesNote: 'keine Formulare, nur eine E-Mail',

  projectsKicker: 'Kapitel 4 · was ich gebaut habe',
  projectsTitle: 'Projekte',
  projects: [
    {
      title: 'HTML Form Editor',
      lines: [
        'Eine Drag-and-drop-Fläche für Firmendokumente und E-Mail-Vorlagen.',
        'Von Grund auf in React und TypeScript gebaut, ohne Page-Builder-Paket.',
      ],
    },
    {
      title: 'AccessVault',
      lines: [
        'Eine Zugangsdatenverwaltung mit den Rollen Admin, Manager und Viewer.',
        'JWT-Anmeldung, bcrypt-Hashing und ein Prüfprotokoll, auf Node.js und MongoDB.',
      ],
    },
  ],
  viewCode: 'Code ansehen',
  viewLive: 'App öffnen',

  certsKicker: 'Kapitel 5 · was ich gelernt habe',
  certsTitle: 'Zertifikate',
  inProgress: 'in Arbeit',

  contactKicker: 'das Ende · sag hallo',
  contactTitle: 'Kontakt',
  contactHeading: 'Hast du ein Projekt\noder eine Stelle im Kopf?',
  contactSub: 'Am besten per E-Mail. WhatsApp geht auch.',
  buildingLabel: 'du baust etwas?',
  buildingText: 'Erzähl mir, was es ist und wann du es brauchst.',
  hiringLabel: 'du stellst ein?',
  hiringText: 'Schick mir die Stelle und ein wenig über das Team.',
  letterHello: 'hallo,',
  letterTitle: 'Erzähl mir ein wenig über dich und was du brauchst.',
  letterSub: 'Am besten per E-Mail. WhatsApp geht auch.',
  envelopeTo: 'an: mafrook',

  thanks: 'danke fürs Vorbeischauen!',
  coffee: 'Kaffee & Code',
};

const ar: HomeCopy = {
  hello: 'مرحباً، أنا مفروق',
  headlineTop: 'أبنيه،',
  headlineBottom: 'وأُبقيه يعمل.',
  workWithMe: 'لنعمل معاً',
  resume: 'السيرة الذاتية',
  photoCaption: 'هذا أنا، مفروق',

  aboutKicker: 'الفصل ١ · عنّي',
  aboutTitle: 'أعطني مشكلة، وسأتحمّلها حتى النهاية.',
  aboutText:
    'من أول مواصفة حتى الخادم الذي يعمل عليه، أوصله إلى النهاية، وأبقى معه بعد إطلاقه. لن تحتاج إلى ملاحقتي لمعرفة الجديد. ستسمع مني أولاً.',

  skillsKicker: 'الفصل ٢ · أدواتي',
  skillsTitle: 'المهارات',
  skillLines: {
    frontend: { label: 'الواجهة الأمامية', line: 'الجزء الذي يلمسه الناس.' },
    backend: { label: 'الواجهة الخلفية', line: 'الجزء الذي لا يلاحظه أحد، حتى يتعطّل.' },
    cloud: { label: 'السحابة و DevOps', line: 'الجزء الذي يبقى مستيقظاً في الليل.' },
    ai: { label: 'البرمجة بمساعدة الذكاء الاصطناعي', line: 'المواصفة أولاً. الكود ثانياً.' },
  },

  experienceKicker: 'الفصل ٣ · أين عملت',
  experienceTitle: 'الخبرة',
  nextOne: '+ التالي',
  nextPage: 'اضغط للصفحة التالية ←',
  startAgain: 'اضغط للبدء من جديد ↻',
  jobs: [
    {
      company: 'Statlight Software Solutions',
      tab: 'Statlight',
      years: '٢٠٢٥ – الآن',
      meta: 'مهندس برمجيات مبتدئ · بنغالور، عمل هجين · يونيو ٢٠٢٥ – الآن',
      steps: [
        {
          title: 'متدرّب',
          tag: 'الأشهر الثلاثة الأولى',
          text: 'بدأت متدرّباً على منصة إدارة القروض وتسجيل العملاء التي تبنيها الشركة لجهات الإقراض.',
        },
        {
          title: 'مهندس برمجيات مبتدئ',
          tag: 'من الشهر الرابع',
          text: 'ترقّيت إلى مهندس برمجيات مبتدئ وبدأت أتولّى وحدات كاملة من أول متطلب حتى التسليم.',
        },
        {
          title: 'من Angular 9 إلى React 18',
          tag: 'الواجهة الأمامية',
          text: 'أنا ضمن الفريق الذي ينقل المنصة من Angular 9 إلى React 18. أبني لوحات التحكم والنماذج وشاشات سير العمل ومحرر القوالب، وأستخدم React Query لتبقى كل شاشة متوافقة مع الخادم.',
        },
        {
          title: 'المحادثة والرسائل النصية، من البداية للنهاية',
          tag: 'التواصل',
          text: 'أتولّى تطبيق المحادثة وخادم المحادثة وخادم الرسائل النصية: ميزات جديدة وإصلاحات ودعم. أعدت بناء المحادثة كأداة إضافية تضيفها الفرق الأخرى دون ربط إضافي، وعالجت البطء في الأيام المزدحمة بتحديث ما يتغيّر على الشاشة فقط.',
        },
        {
          title: 'الواجهات البرمجية والصلاحيات',
          tag: 'الواجهة الخلفية',
          text: 'أبني واجهات Node.js و Express مع تسجيل دخول آمن وصلاحيات حسب الدور، مدعومة بـ MongoDB.',
        },
        {
          title: 'الاستضافة والإطلاق والمراقبة',
          tag: 'التشغيل',
          text: 'أشغّل هذه الخدمات على أجهزة افتراضية في DigitalOcean، وأتولّى النشر، وأتتبّع الأعطال بعد الإطلاق وأصلحها. لوحة مركزية في Prometheus و Grafana تعرض حالة خادمي المحادثة والرسائل.',
        },
      ],
    },
    {
      company: 'a1ideaz',
      tab: 'a1ideaz',
      years: '٢٠٢٤ – ٢٥',
      meta: 'مدرّب تقني ومطوّر مستقل · ماييلادوثوراي · أكتوبر ٢٠٢٤ – فبراير ٢٠٢٥',
      steps: [
        {
          title: 'مدرّب تقني',
          tag: 'التدريس',
          text: 'علّمت الطلاب JavaScript وأساسيات التطوير المتكامل: بناء تطبيقات CRUD وتسجيل الدخول وواجهات REST.',
        },
        {
          title: 'مطوّر مستقل',
          tag: 'عمل للعملاء',
          text: 'وتوليت أيضاً أعمال تطوير مستقلة لعملاء من الشركات.',
        },
      ],
    },
  ],

  servicesKicker: 'لمشروعك',
  servicesTitle: 'ما يمكنني فعله لك',
  services: [
    { ask: 'عندي تصميم، لكن لا يوجد تطبيق.', code: 'build(yourDesign)', reply: 'سأبنيه، شاشة بعد شاشة.' },
    {
      ask: 'يجب أن يعمل مع خدمات أخرى.',
      code: 'connect(apis)',
      reply: 'سأربط النقاط: تكامل مع خدمات خارجية.',
    },
    { ask: 'إنه بطيء، وعالق في منتصف الطريق.', code: 'fix(slowApp)', reply: 'سأجد ما يعيقه، وأجعله يتحرك.' },
    { ask: 'إنه جاهز. والآن ماذا؟', code: 'run(yourApp)', reply: 'سأطلقه، وأبقي عيني عليه.' },
  ],
  servicesButton: 'أخبرني عن مشروعك',
  servicesNote: 'لا نماذج، بريد واحد فقط',

  projectsKicker: 'الفصل ٤ · ما بنيته',
  projectsTitle: 'المشاريع',
  projects: [
    {
      title: 'HTML Form Editor',
      lines: [
        'لوحة سحب وإفلات لبناء مستندات الشركة وقوالب البريد.',
        'مبني من الصفر بـ React و TypeScript، دون أي حزمة لبناء الصفحات.',
      ],
    },
    {
      title: 'AccessVault',
      lines: [
        'مدير لبيانات الدخول بأدوار Admin و Manager و Viewer.',
        'تسجيل دخول JWT وتشفير bcrypt وسجل تدقيق، على Node.js و MongoDB.',
      ],
    },
  ],
  viewCode: 'عرض الكود',
  viewLive: 'افتح التطبيق',

  certsKicker: 'الفصل ٥ · ما درسته',
  certsTitle: 'الشهادات',
  inProgress: 'قيد التقدم',

  contactKicker: 'النهاية · قل مرحباً',
  contactTitle: 'تواصل معي',
  contactHeading: 'هل لديك مشروع\nأو وظيفة في بالك؟',
  contactSub: 'البريد الإلكتروني هو الأفضل. وواتساب مناسب أيضاً.',
  buildingLabel: 'تبني شيئاً؟',
  buildingText: 'أخبرني ما هو ومتى تحتاجه.',
  hiringLabel: 'توظّف؟',
  hiringText: 'أرسل لي الوظيفة وقليلاً عن الفريق.',
  letterHello: 'مرحباً،',
  letterTitle: 'أخبرني قليلاً عنك وعمّا تحتاجه.',
  letterSub: 'البريد الإلكتروني هو الأفضل. وواتساب مناسب أيضاً.',
  envelopeTo: 'إلى: مفروق',

  thanks: 'شكراً لزيارتك!',
  coffee: 'قهوة وكود',
};

const copies: Record<Language, HomeCopy> = { en, de, ar };

export const getHomeCopy = (language: Language): HomeCopy => copies[language];
