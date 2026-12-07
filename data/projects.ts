export type ProjectCategory =
  | 'Applications'
  | 'Websites'
  | 'Desktop Software'
  | 'Mobile Apps'
  | 'Games'
  | 'Developer Tools'
  | 'Experiments'
  | 'Other';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Applications',
  'Websites',
  'Desktop Software',
  'Mobile Apps',
  'Games',
  'Developer Tools',
  'Experiments',
  'Other',
];

export interface DownloadBuild {
  label: string;
  platform: 'Windows' | 'Android' | 'macOS' | 'iOS' | 'Linux' | 'Other';
  version: string;
  size?: string;
  url: string;
  fileType: string;
}

export interface ProjectGalleryMedia {
  src: string;
  caption: string;
  kind: 'screenshot' | 'asset' | 'mockup';
}

export interface ProjectEntry {
  id: string;
  num: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  thumbnail: string;
  coverImage: string;
  galleryImages: ProjectGalleryMedia[];
  technologies: string[];
  features: string[];
  featured: boolean;
  featuredLayout?: 'lead-8-4' | 'offset-5-7' | 'diptych-left' | 'diptych-right';
  projectStatus: string;
  platformsSummary: string;
  liveWebsiteUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  windowsDownloadUrl?: DownloadBuild[];
  androidDownloadUrl?: DownloadBuild[];
  otherDownloadUrls?: DownloadBuild[];
  creationDate: string;
  mobileAspect?: '16/9' | '4/3' | '3/4';
}

export interface ExperimentEntry {
  id: string;
  num: string;
  title: string;
  note: string;
  description: string;
  category: 'MINI TOOL' | 'UI PROTOTYPE' | 'CREATIVE CODE' | 'RESEARCH LAB' | 'UNFINISHED';
  date: string;
  image: string;
  imageKind: 'screenshot' | 'artwork' | 'mockup' | 'asset';
  href: string;
  external?: boolean;
  technologies: string[];
  sandboxKey?: 'glsl-warp' | 'type-physics' | 'ragas-matrix';
}

export const CREATOR_PROFILE = {
  brand: 'KNOXX ZONE®',
  name: 'Ayush Singh',
  role: 'B.Tech CSE (AI & ML) Student · SRM IST, Chennai',
  tagline: 'An independent space for projects, experiments and digital creations.',
  intro:
    'KNOXX ZONE® is my personal creative workshop built by Ayush Singh—an independent space gathering the real applications, websites, native desktop & mobile software, AI pipelines, and technical experiments shipped across repositories.',
  philosophy:
    'Every tool starts as a practical friction worth removing—from zero-bloat local document inspection and cross-platform offline audio playback to civic GIS monitoring, contract governance, and grounded RAG evaluation.',
  whatICreate: [
    'Desktop & Native Applications',
    'Full-Stack Web Platforms & AI UI',
    'Mobile Apps & Cross-Platform Utilities',
    'RAG Pipelines & Developer Tools',
  ],
  interests:
    'Systems Tooling · Next.js & TypeScript · Native Windows / Android / Apple Apps · RAG & Evaluation · GLSL & Creative Coding',
  email: '090109ayush@gmail.com',
  githubUrl: 'https://github.com/gameszoom325-cell',
  linkedinUrl: 'https://www.linkedin.com/in/ayush-singh-705a63397',
  location: 'Chennai, India',
  archiveVersion: 'ARCHIVE V.26',
} as const;

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'clearoffice-viewer',
    num: '01',
    name: 'ClearOfficeViewer',
    slug: 'clearoffice-viewer',
    description:
      'Offline-first Windows, Android, iOS & macOS document viewer and PDF editor supporting PDF, Word, PowerPoint, spreadsheets, images, and HTML files.',
    longDescription:
      'ClearOfficeViewer strips away heavy office suite startup times so you can inspect PDFs, Word documents (.doc/.docx), PowerPoint decks (.ppt/.pptx), Excel spreadsheets (.xls/.xlsx/.csv), images, and local HTML pages offline with multi-tab navigation, full PDF annotations, in-place PDF text replacement, Vision/PDFium rendering, and persistent local SQLite history.',
    problemStatement:
      'Opening a multi-megabyte PDF, spreadsheet, or slide deck on local storage should not require cloud uploads or wait for full office suites to boot.',
    category: 'Desktop Software',
    secondaryCategories: ['Mobile Apps', 'Applications'],
    thumbnail: '/projects/clearoffice-home.png',
    coverImage: '/projects/clearoffice-home.png',
    galleryImages: [
      {
        src: '/projects/clearoffice-home.png',
        caption: 'Windows 11 Desktop Home & Document Library with Mica translucency',
        kind: 'screenshot',
      },
      {
        src: '/projects/clearoffice-pdf.png',
        caption: 'Native PDF Viewer with thumbnails, search, annotations, and text editing',
        kind: 'screenshot',
      },
      {
        src: '/projects/clearoffice-ppt.png',
        caption: 'Offline PowerPoint (.pptx/.ppt) deck viewer with slide thumbnails and speaker notes',
        kind: 'screenshot',
      },
      {
        src: '/projects/clearoffice-icon.png',
        caption: 'ClearOfficeViewer official application mark',
        kind: 'asset',
      },
    ],
    technologies: [
      'C# / .NET 9 WPF',
      'Kotlin / Jetpack Compose',
      'SwiftUI (iOS & macOS)',
      'PDFsharp / PDFium / PDFKit',
      'OpenXml / NPOI',
      'SQLite',
    ],
    features: [
      'Multi-tab offline inspection for PDF, Word, PowerPoint, Excel/CSV, Images, and HTML',
      'Full PDF annotation suite (highlights, ink, sticky notes, shapes) & in-place PDF text editing saved back to disk',
      'Native Windows 11 Setup (.exe) & Portable (.exe) builds plus Android APK v2.0.0 release',
      'Dedicated Apple SwiftUI targets for iPhone, iPad (PencilKit), and macOS',
    ],
    featured: true,
    featuredLayout: 'lead-8-4',
    projectStatus: 'SHIPPED V2.0.0',
    platformsSummary: 'WINDOWS · ANDROID · IOS & MACOS SOURCE',
    githubUrl: 'https://github.com/gameszoom325-cell/ClearOfficeViewer',
    windowsDownloadUrl: [
      {
        label: 'Download Windows Installer (.exe)',
        platform: 'Windows',
        version: 'v2.0.0',
        size: '74.89 MB',
        url: 'https://github.com/gameszoom325-cell/ClearOfficeViewer/releases/download/v2.0.0/ClearOfficeViewer-Setup.exe',
        fileType: '.exe',
      },
      {
        label: 'Download Windows Portable (.exe)',
        platform: 'Windows',
        version: 'v2.0.0',
        size: '77.64 MB',
        url: 'https://github.com/gameszoom325-cell/ClearOfficeViewer/releases/download/v2.0.0/ClearOfficeViewer-Portable.exe',
        fileType: '.exe',
      },
    ],
    androidDownloadUrl: [
      {
        label: 'Download Android APK (.apk)',
        platform: 'Android',
        version: 'v2.0.0',
        size: '21.86 MB',
        url: 'https://github.com/gameszoom325-cell/ClearOfficeViewer/releases/download/v2.0.0/ClearOfficeViewer-Android.apk',
        fileType: '.apk',
      },
    ],
    creationDate: '2026.12',
    mobileAspect: '16/9',
  },
  {
    id: 'landwatch-ai',
    num: '02',
    name: 'LandWatch AI',
    slug: 'landwatch-ai',
    description:
      'Predictive land acquisition intelligence platform helping statutory officers identify high-risk parcels and statutory delays early.',
    longDescription:
      'LandWatch AI is a civic GIS & statutory monitoring web platform built for District Collectors and Land Acquisition Officers. It couples interactive cadastral survey maps with predictive bottleneck indicators 60–120 days prior to statutory expiry so infrastructure corridors remain unblocked.',
    problemStatement:
      'Public infrastructure projects stall silently when land acquisition notices, objections, and survey parcel anomalies are tracked only in disconnected manual files.',
    category: 'Websites',
    secondaryCategories: ['Applications'],
    thumbnail: '/projects/live-landwatch.png',
    coverImage: '/projects/live-landwatch.png',
    galleryImages: [
      {
        src: '/projects/live-landwatch.png',
        caption: 'Live deployment screenshot of LandWatch AI (landwatch-tau.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/landwatch-repo.png',
        caption: 'Cadastral intelligence UI screen captured from repository assets',
        kind: 'screenshot',
      },
      {
        src: '/projects/landwatch-alt.jpg',
        caption: 'District parcel risk overview interface',
        kind: 'screenshot',
      },
    ],
    technologies: ['HTML / CSS / JS', 'GIS Parcel Mapping', 'Land News API', 'Tailwind CSS', 'Vercel'],
    features: [
      'Officer-first statutory delay risk dashboard and alert triage',
      'Interactive parcel survey status and acquisition stage tracking',
      'Integrated regional land acquisition policy & news feed (/api/land-news)',
    ],
    featured: true,
    featuredLayout: 'offset-5-7',
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB APPLICATION · VERCEL',
    liveWebsiteUrl: 'https://landwatch-tau.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/landwatch',
    creationDate: '2026.09',
    mobileAspect: '4/3',
  },
  {
    id: 'cinematic-music-player',
    num: '03',
    name: 'Cinematic Music Player',
    slug: 'cinematic-music-player',
    description:
      'Cross-platform private music player with gapless local playback, Impeller GLSL 460 shaders, offline library, and Firebase cloud sync.',
    longDescription:
      'Engineered with Flutter and Riverpod for Windows and Android, Cinematic Music Player pairs local audio library indexing and gapless playback (`just_audio` / `just_audio_windows`) with dynamic palette extraction, GLSL shader backdrops, ad-blocked Web MP3 download interception, and cross-device Firebase sync.',
    problemStatement:
      'Listening across desktop and mobile often forces users into subscription silos with bloated UIs and no seamless offline + cross-device library sync.',
    category: 'Desktop Software',
    secondaryCategories: ['Mobile Apps', 'Applications'],
    thumbnail: '/projects/cinematic-preview.svg',
    coverImage: '/projects/cinematic-preview.svg',
    galleryImages: [
      {
        src: '/projects/cinematic-preview.svg',
        caption: 'Presentation Mockup — Flutter 4-tab audio sanctuary & v1.5.0 release architecture',
        kind: 'mockup',
      },
      {
        src: '/projects/cinematic-icon.png',
        caption: 'Cinematic Music Player application icon from repository assets',
        kind: 'asset',
      },
    ],
    technologies: [
      'Flutter / Dart',
      'Riverpod',
      'just_audio',
      'Impeller GLSL 460',
      'Firebase Auth & Firestore',
      'Win32 / Android',
    ],
    features: [
      'Streamlined 4-tab navigation (Home, Library, Web MP3, Settings) with dynamic album palette glow',
      'Cross-device Firebase Authentication, Cloud Firestore & Storage library sync (v1.4+)',
      'Native Windows installer (.exe), portable Windows ZIP, and Android APK v1.5.0 builds',
      'WebView MP3 download interception with automatic local library rescan',
    ],
    featured: true,
    featuredLayout: 'diptych-left',
    projectStatus: 'SHIPPED V1.5.0',
    platformsSummary: 'WINDOWS · ANDROID · FLUTTER',
    githubUrl: 'https://github.com/gameszoom325-cell/Cinematic-Music-Player',
    windowsDownloadUrl: [
      {
        label: 'Download Windows Setup (.exe)',
        platform: 'Windows',
        version: 'v1.5.0',
        size: '36.67 MB',
        url: 'https://github.com/gameszoom325-cell/Cinematic-Music-Player/releases/download/v1.5.0/CinematicMusicPlayerSetup-v1.5.0.exe',
        fileType: '.exe',
      },
      {
        label: 'Download Windows Portable (.zip)',
        platform: 'Windows',
        version: 'v1.5.0',
        size: '53.25 MB',
        url: 'https://github.com/gameszoom325-cell/Cinematic-Music-Player/releases/download/v1.5.0/CinematicMusicPlayer-Windows-v1.5.0.zip',
        fileType: '.zip',
      },
    ],
    androidDownloadUrl: [
      {
        label: 'Download Android APK (.apk)',
        platform: 'Android',
        version: 'v1.5.0',
        size: '71.99 MB',
        url: 'https://github.com/gameszoom325-cell/Cinematic-Music-Player/releases/download/v1.5.0/CinematicMusicPlayer-v1.5.0.apk',
        fileType: '.apk',
      },
    ],
    creationDate: '2026.11',
    mobileAspect: '3/4',
  },
  {
    id: 'contract2action-busitech',
    num: '04',
    name: 'Contract2Action AI (Busitech)',
    slug: 'contract2action-busitech',
    description:
      'Enterprise contract intelligence platform transforming static agreements into tracked obligations, human approvals, and risk analytics.',
    longDescription:
      'Busitech / Contract2Action AI bridges contract documents and operational execution. Built on React 19, TypeScript, Recharts, Drizzle ORM, and Express, it provides portfolio health scoring, priority obligation timelines, human-in-the-loop approval gates, and immutable audit logs.',
    problemStatement:
      'Critical renewal dates, SLA clauses, and compliance obligations get buried inside static PDF agreements with no accountable workflow.',
    category: 'Applications',
    secondaryCategories: ['Websites'],
    thumbnail: '/projects/live-busitech.png',
    coverImage: '/projects/live-busitech.png',
    galleryImages: [
      {
        src: '/projects/live-busitech.png',
        caption: 'Live deployment screenshot of Contract2Action AI (busitech-dmop-nine.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/busitech-repo.jpg',
        caption: 'Enterprise obligation & governance overview interface',
        kind: 'screenshot',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Recharts', 'Express', 'Drizzle ORM'],
    features: [
      'Obligation timeline & deadline priority triage across active contracts',
      'Human-in-the-loop multi-stage approval workflows (/approvals)',
      'Executive portfolio risk charts & immutable audit activity trail',
      'Service Worker metadata cache for offline fallback resilience',
    ],
    featured: true,
    featuredLayout: 'diptych-right',
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'FULL-STACK WEB APP · VERCEL',
    liveWebsiteUrl: 'https://busitech-dmop-nine.vercel.app/',
    githubUrl: 'https://github.com/gameszoom325-cell/busitech',
    creationDate: '2026.10',
    mobileAspect: '16/9',
  },
  {
    id: 'shiftsync-ai',
    num: '05',
    name: 'ShiftSync AI',
    slug: 'shiftsync-ai',
    description:
      'Zero-trust workforce and campus transparency portal connecting construction workers, students, and institutional admins.',
    longDescription:
      'ShiftSync AI is a role-governed transparency platform built with React 19, TypeScript, Express, Firebase Firestore ABAC security rules, and server-side Gemini AI integration. It guides users through organization and role selection into dedicated code-split portals for Construction Workers/Admins and College Students/Admins.',
    problemStatement:
      'Both worksites and educational campuses suffer when attendance logs, safety complaints, and skill credentials lack tamper-evident shared visibility.',
    category: 'Applications',
    secondaryCategories: ['Websites'],
    thumbnail: '/projects/shiftsync-repo.jpg',
    coverImage: '/projects/live-shiftsync.png',
    galleryImages: [
      {
        src: '/projects/live-shiftsync.png',
        caption: 'Live deployment screenshot of ShiftSync AI (shiftsnc.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/shiftsync-repo.jpg',
        caption: 'Workforce & campus transparency overview screen',
        kind: 'screenshot',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Express', 'Firebase Firestore', 'ABAC Rules', 'Gemini AI'],
    features: [
      '3-step guided login for Construction Sites & Colleges with strict role verification',
      'Hardened Firebase Firestore Attribute-Based Access Control (ABAC) rules',
      'Attendance ledgers, safety complaint reporting & verified skill passport tracking',
    ],
    featured: false,
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB APPLICATION · VERCEL',
    liveWebsiteUrl: 'https://shiftsnc.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/Shiftsnc',
    creationDate: '2026.10',
    mobileAspect: '4/3',
  },
  {
    id: 'smart-farmer-portal',
    num: '06',
    name: 'Smart Farmer Portal',
    slug: 'smart-farmer-portal',
    description:
      'Direct grain booking and zero-waiting APMC mandi dock scheduling platform designed for accessible farmer workflows.',
    longDescription:
      'Smart Farmer Portal enables farmers to select crops, book mandi time slots, choose vehicle types, and generate verified gate passes to minimize queue congestion at procurement yards.',
    problemStatement:
      'Unscheduled arrivals at agricultural mandis waste fuel, spoil produce, and keep farmers waiting hours without transparent slot visibility.',
    category: 'Websites',
    thumbnail: '/projects/live-smartfarmer.png',
    coverImage: '/projects/live-smartfarmer.png',
    galleryImages: [
      {
        src: '/projects/live-smartfarmer.png',
        caption: 'Live deployment screenshot of Smart Farmer Portal (smartfarmerportal.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/smartfarmer-repo.png',
        caption: 'Mandi pass & grain booking UI from repository assets',
        kind: 'screenshot',
      },
      {
        src: '/projects/smartfarmer-alt.jpg',
        caption: 'Crop & dock scheduling flow',
        kind: 'screenshot',
      },
    ],
    technologies: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Voice & Icon UX', 'Vercel'],
    features: [
      'Icon-driven grain crop, date, vehicle & dock slot selection',
      'Instant verified Mandi Pass generation for faster gate check-in',
      'High-contrast mobile-first layout tailored for field connectivity',
    ],
    featured: false,
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB APPLICATION · VERCEL',
    liveWebsiteUrl: 'https://smartfarmerportal.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/smartfarmerportal',
    creationDate: '2026.09',
    mobileAspect: '16/9',
  },
  {
    id: 'edutrack-tuition-portal',
    num: '07',
    name: 'EduTrack Tuition Portal',
    slug: 'edutrack-tuition-portal',
    description:
      'Class 6–12 study repository and student ERP featuring class notes, handouts, attendance, and fee ledger management.',
    longDescription:
      'EduTrack Tuition Portal organizes academic operations for Classes 6 through 12 with separate role-authenticated portals for teachers/admins and students—combining curated chapter notes, inline document viewing, class scheduling, and fee status records backed by Firebase.',
    problemStatement:
      'Small coaching centers and tuition batches often juggle PDFs, WhatsApp messages, and fee notebooks across disconnected tools.',
    category: 'Applications',
    secondaryCategories: ['Websites'],
    thumbnail: '/projects/edutrack-admin.png',
    coverImage: '/projects/live-edutrack.png',
    galleryImages: [
      {
        src: '/projects/live-edutrack.png',
        caption: 'Live deployment screenshot of EduTrack (tutionportal-omega.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/edutrack-admin.png',
        caption: 'Teacher & admin ERP dashboard (repository screenshot)',
        kind: 'screenshot',
      },
      {
        src: '/projects/edutrack-student.png',
        caption: 'Class 6–12 student ERP & study portal (repository screenshot)',
        kind: 'screenshot',
      },
      {
        src: '/projects/edutrack-dark.png',
        caption: 'Dark theme administrative overview (repository screenshot)',
        kind: 'screenshot',
      },
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase', 'Role-Based Auth'],
    features: [
      'Protected role-gated logins for Admins, Teachers, and Students',
      'Class 6–12 notes repository with built-in document viewer',
      'Student enrollment approvals, attendance, and fee tracking dashboard',
    ],
    featured: false,
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB APPLICATION · VERCEL',
    liveWebsiteUrl: 'https://tutionportal-omega.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/Edu-Std-Teach.Portal',
    creationDate: '2026.11',
    mobileAspect: '4/3',
  },
  {
    id: 'campuscash-ai-copilot',
    num: '08',
    name: 'CampusCash AI Copilot',
    slug: 'campuscash-ai-copilot',
    description:
      'Student expense tracking and AI budget manager featuring spreadsheet ledgers, receipt scanning, voice entry, and savings goals.',
    longDescription:
      'CampusCash AI Copilot (`Expense-Manager`) combines traditional student bookkeeping with Gemini AI coaching, voice expense entry, receipt scanning, interactive charts, an Excel-like spreadsheet ledger, and what-if budget simulations backed by Firebase and XLSX/PDF export.',
    problemStatement:
      'Students struggle to track small daily UPI/cash expenses alongside monthly allowance limits using tedious manual spreadsheets.',
    category: 'Applications',
    secondaryCategories: ['Websites'],
    thumbnail: '/projects/campuscash-repo.jpg',
    coverImage: '/projects/live-campuscash.png',
    galleryImages: [
      {
        src: '/projects/live-campuscash.png',
        caption: 'Live deployment screenshot of CampusCash (expense-orpin-psi.vercel.app)',
        kind: 'screenshot',
      },
      {
        src: '/projects/campuscash-repo.jpg',
        caption: 'CampusCash AI Copilot dashboard preview',
        kind: 'screenshot',
      },
    ],
    technologies: ['React', 'TypeScript', 'Firebase', 'Gemini AI', 'jsPDF', 'SheetJS (xlsx)'],
    features: [
      'AI Financial Coach, conversational assistant & What-If budget simulator',
      'Receipt Scanner modal & voice-driven rapid expense logging',
      'Excel spreadsheet view, PDF report export & savings goal tracking',
    ],
    featured: false,
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB APP · PRIVATE REPO',
    liveWebsiteUrl: 'https://expense-orpin-psi.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/Expense-Manager',
    isPrivateRepo: true,
    creationDate: '2026.10',
    mobileAspect: '4/3',
  },
  {
    id: 'online-compiler',
    num: '09',
    name: 'Online Compiler',
    slug: 'online-compiler',
    description:
      'Multi-language browser code IDE powered by Monaco Editor and Piston API runtime for C, C++, Python, Java, JS/TS, Go, Rust, SQL, and HTML.',
    longDescription:
      'Online Compiler provides a split-pane browser development environment built with React, TypeScript, Vite, and `@monaco-editor/react`. Users can switch across 16+ compiled & scripted languages, persist per-language code in `localStorage`, resize panes via a live splitter, and run code via Piston or HTML preview.',
    problemStatement:
      'Quickly testing multi-language snippets during coursework or interviews should not require local compilers or IDE setup.',
    category: 'Developer Tools',
    secondaryCategories: ['Websites'],
    thumbnail: '/projects/live-onlinecompiler.png',
    coverImage: '/projects/live-onlinecompiler.png',
    galleryImages: [
      {
        src: '/projects/live-onlinecompiler.png',
        caption: 'Live deployment screenshot of Online Compiler (onlinecomplier-kappa.vercel.app)',
        kind: 'screenshot',
      },
    ],
    technologies: ['React', 'TypeScript', 'Monaco Editor', 'Piston API', 'Express', 'Vite'],
    features: [
      'Full `@monaco-editor/react` code editor with language syntax & starter templates',
      'Resizable split-pane output console with local persistence & restore prompts',
      'Supports C, C++, C#, Python, Java, Kotlin, JS/TS, Go, Rust, R, SQL, Dart, Ruby, and HTML',
    ],
    featured: false,
    projectStatus: 'LIVE WEB APP',
    platformsSummary: 'WEB IDE · VERCEL',
    liveWebsiteUrl: 'https://onlinecomplier-kappa.vercel.app',
    githubUrl: 'https://github.com/gameszoom325-cell/onlinecomplier',
    creationDate: '2026.10',
    mobileAspect: '16/9',
  },
  {
    id: 'ragviews',
    num: '10',
    name: 'RAGViews',
    slug: 'ragviews',
    description:
      'Grounded Retrieval-Augmented Generation system and Streamlit search workbench using LangChain, OpenAI, FAISS, and Ragas evaluation.',
    longDescription:
      'RAGViews (`rag-eval-ragas`) is a Python 3.10+ RAG engineering pipeline combining recursive document chunking, OpenAI `text-embedding-3-small` vectors, local FAISS retrieval, injection/traversal query sanitization, MCP server hooks, a Streamlit `.txt`/`.pdf` search UI (`app.py`), and automated Ragas threshold benchmarking.',
    problemStatement:
      'Evaluating whether a RAG system actually stays grounded in retrieved context requires deterministic pipelines and quantitative Ragas thresholds rather than ad-hoc prompting.',
    category: 'Developer Tools',
    secondaryCategories: ['Experiments'],
    thumbnail: '/projects/ragviews-preview.svg',
    coverImage: '/projects/ragviews-preview.svg',
    galleryImages: [
      {
        src: '/projects/ragviews-preview.svg',
        caption: 'Presentation Mockup — RAGViews Ingestion, FAISS Retrieval & Ragas Evaluation Architecture',
        kind: 'mockup',
      },
    ],
    technologies: ['Python 3.10+', 'LangChain', 'OpenAI API', 'FAISS', 'Ragas', 'Streamlit', 'MCP'],
    features: [
      'Deterministic `gpt-4o-mini` (`temperature=0.0`) retrieval with top-k FAISS context grounding',
      'Streamlit workbench supporting ad-hoc `.txt` and `.pdf` in-memory indexing',
      'Quantitative Ragas evaluation suite (`evals.py`, `benchmark.py`, JSONL datasets)',
      'Query sanitization guards against prompt injection & path traversal',
    ],
    featured: false,
    projectStatus: 'OPEN SOURCE WORKBENCH',
    platformsSummary: 'PYTHON · STREAMLIT · CLI',
    githubUrl: 'https://github.com/gameszoom325-cell/ragviews',
    creationDate: '2026.11',
    mobileAspect: '4/3',
  },
];

export const EXPERIMENTS: ExperimentEntry[] = [
  {
    id: 'EXP_01',
    num: '01',
    title: 'Pointer Warp Shader',
    note: 'Pointer-velocity WebGL distortion surface built for KNOXX ZONE®.',
    description:
      'Interactive Three.js & GLSL fragment shader experiment testing chromatic velocity distortion and subtle specular relief across editorial surfaces.',
    category: 'CREATIVE CODE',
    date: '2026.12',
    image: '/stitch/exp-shader.svg',
    imageKind: 'artwork',
    href: '#lab-sandbox',
    technologies: ['Three.js', 'GLSL', 'WebGL2', 'TypeScript'],
    sandboxKey: 'glsl-warp',
  },
  {
    id: 'EXP_02',
    num: '02',
    title: 'Brutalist Portfolio UI Study',
    note: 'Early GSAP ScrollTrigger & ambient background layout prototype.',
    description:
      'Archived UI/UX study repository (`portfolio-UI-UX`) exploring scroll-driven ambient shaders, magnetic cursor states, and brutalist editorial typography.',
    category: 'UI PROTOTYPE',
    date: '2026.11',
    image: '/projects/exp-monolith-ui.jpg',
    imageKind: 'asset',
    href: 'https://github.com/gameszoom325-cell/portfolio-UI-UX',
    external: true,
    technologies: ['React', 'GSAP ScrollTrigger', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'EXP_03',
    num: '03',
    title: 'Ragas Retrieval Benchmark',
    note: 'Deterministic FAISS grounding & threshold evaluation runner.',
    description:
      'Evaluation harness (`evals.py` / `benchmark.py`) inside `ragviews` that scores faithfulness, answer relevancy, and context precision against JSONL test suites.',
    category: 'RESEARCH LAB',
    date: '2026.11',
    image: '/projects/ragviews-preview.svg',
    imageKind: 'mockup',
    href: '/projects/ragviews',
    technologies: ['Python', 'Ragas', 'FAISS', 'MCP'],
    sandboxKey: 'ragas-matrix',
  },
  {
    id: 'EXP_04',
    num: '04',
    title: 'Impeller GLSL 460 Audio Shaders',
    note: 'Hardware fragment shader visualizers inside Cinematic Music Player.',
    description:
      'Real-time Flutter Impeller GLSL shader backdrops paired with palette-extracted album artwork colors for desktop and Android audio playback.',
    category: 'CREATIVE CODE',
    date: '2026.11',
    image: '/projects/exp-kinetix.jpg',
    imageKind: 'asset',
    href: '/projects/cinematic-music-player',
    technologies: ['Flutter Impeller', 'GLSL 460', 'PaletteGenerator'],
    sandboxKey: 'type-physics',
  },
];
