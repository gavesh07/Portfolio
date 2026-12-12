export type StackIconKey =
  | 'c'
  | 'python'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'git'
  | 'archlinux'
  | 'windows'
  | 'neovim'
  | 'vscode'
  | 'vercel';

export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export interface ProjectLink {
  label: 'LIVE' | 'SOURCE';
  url: string;
}

export type PreviewSchematicType = 'code2chill' | 'campus-connect';

export interface ProjectItem {
  index: string;
  title: string;
  status: string;
  tagline: string;
  details: string;
  stack: string[];
  links: ProjectLink[];
  /** Drop-in WebP/PNG screenshot path under public/ */
  previewImage?: string;
  previewSchematic: PreviewSchematicType;
  previewLabel: string;
}

export interface StackEntry {
  name: string;
  icon: StackIconKey;
  note: string;
}

export interface StackCategory {
  index: string;
  title: string;
  items: StackEntry[];
}

export interface NowLogEntry {
  key: string;
  value: string;
}

export interface ContactLink {
  label: string;
  handle: string;
  url: string;
}

export function isPlaceholderValue(value: string): boolean {
  return value.trim().startsWith('[') && value.trim().endsWith(']');
}

export const PORTFOLIO_DATA = {
  brand: {
    mark: 'GAVESH // 07',
    shortName: 'GAVESH',
    year: '2026',
  },

  nav: [
    { index: '01', label: 'WORK', href: '#work' },
    { index: '02', label: 'STACK', href: '#stack' },
    { index: '03', label: 'ABOUT', href: '#about' },
    { index: '04', label: 'CONTACT', href: '#contact' },
  ] satisfies NavItem[],

  hero: {
    kicker: '[ B.TECH CSE // FIRST YEAR // SYSTEMS & WEB ]',
    headlineLead: 'Building fast',
    headlineItalic: 'interfaces',
    headlineTail: 'and low-level tools.',
    subcopy:
      'First-year B.Tech CSE student writing C, Python, and clean web interfaces while strengthening systems and algorithmic fundamentals.',
    primaryAction: {
      label: 'EXPLORE WORK',
      href: '#work',
    },
    secondaryAction: {
      label: 'GITHUB',
      url: 'https://github.com/gavesh07',
    },
    axisSpecs: [
      { code: '01', label: 'SYSTEMS & LOW-LEVEL' },
      { code: '02', label: 'WEB INTERFACES' },
      { code: '03', label: 'OPEN SOURCE' },
    ],
  },

  projects: [
    {
      index: '01',
      title: 'Code2Chill Website',
      status: 'PRODUCTION // CLUB FRONTEND',
      tagline: 'Brutalist dark-mode club frontend engineered for speed and motion.',
      details:
        "Designed and built the official frontend for Chitkara University's Code2Chill technical club with responsive layouts and custom motion choreography.",
      stack: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
      links: [
        { label: 'SOURCE', url: 'https://github.com/gavesh07/Code2Chill-Website' },
        { label: 'LIVE', url: 'https://code2chill-chitkara.vercel.app/' },
      ],
      previewImage: '/previews/code2chill.webp',
      previewSchematic: 'code2chill',
      previewLabel: 'LIVE // CODE2CHILL-CHITKARA.VERCEL.APP',
    },
    {
      index: '02',
      title: 'Campus-Connect (Auth Architecture)',
      status: 'COLLABORATION // FULL-STACK',
      tagline: 'Full-stack authentication routes and frontend access flows.',
      details:
        'Collaborated on a student campus platform; implemented backend authentication endpoints (auth.py, auth_routes.py) and corresponding frontend login/signup pages.',
      stack: ['Python', 'FastAPI', 'REST API', 'SQLite'],
      links: [
        { label: 'SOURCE', url: 'https://github.com/pranav-pushya/Campus-Connect' },
      ],
      previewImage: '/previews/campus-connect.webp',
      previewSchematic: 'campus-connect',
      previewLabel: 'DASHBOARD // CAMPUS-CONNECT',
    },
    // Project 03 (CLI Movie & Watchlist Tool) — uncomment once repository is pushed live on GitHub:
    // {
    //   index: '03',
    //   title: 'CLI Movie & Watchlist Tool',
    //   status: 'ACTIVE BUILD // TERMINAL UTILITY',
    //   tagline: 'Terminal-first media search and local watchlist utility.',
    //   details:
    //     'Lightweight command-line tool engineered for fast query lookups, error-resilient scraping, and local watchlist tracking without browser bloat.',
    //   stack: ['Python', 'CLI', 'Scraping'],
    //   links: [{ label: 'SOURCE', url: 'https://github.com/gavesh07/<repo>' }],
    //   previewImage: undefined,
    //   previewSchematic: 'campus-connect',
    //   previewLabel: 'STDOUT // CLI_WATCHLIST',
    // },
  ] satisfies ProjectItem[],

  stack: [
    {
      index: '02.1',
      title: 'LANGUAGES',
      items: [
        { name: 'C', icon: 'c', note: 'SYSTEMS' },
        { name: 'Python', icon: 'python', note: 'CLI & BACKEND' },
        { name: 'JavaScript', icon: 'javascript', note: 'SCRIPTING' },
        { name: 'HTML5', icon: 'html5', note: 'MARKUP' },
        { name: 'CSS3', icon: 'css3', note: 'STYLING' },
      ],
    },
    {
      index: '02.2',
      title: 'ENVIRONMENT & TOOLS',
      items: [
        { name: 'Git & GitHub', icon: 'git', note: 'VERSION CONTROL' },
        { name: 'Arch Linux', icon: 'archlinux', note: 'PRIOR DISTRO' },
        { name: 'Windows', icon: 'windows', note: 'CURRENTLY ON WINDOWS' },
        { name: 'Neovim', icon: 'neovim', note: 'TERMINAL EDITOR' },
        { name: 'VS Code', icon: 'vscode', note: 'CODE EDITOR' },
        { name: 'Vercel', icon: 'vercel', note: 'DEPLOYMENTS' },
      ],
    },
  ] satisfies StackCategory[],

  about: {
    lead: 'First-year B.Tech Computer Science student building from fundamentals upward.',
    paragraphs: [
      "I'm a B.Tech CSE student and member of the Code2Chill technical team at Chitkara University, focused on building strong computer science foundations through C programming, data structures, and algorithms.",
      'Alongside systems study, I build fast web interfaces and backend auth flows—prioritizing clean architecture, minimal surface area, and deliberate typography over visual noise.',
    ],
    specs: [
      { label: 'PROGRAM', value: 'B.TECH CSE // YEAR 01' },
      { label: 'TEAM', value: 'CODE2CHILL TECHNICAL' },
      { label: 'FOCUS', value: 'C / PYTHON / WEB' },
    ],
    nowTitle: 'CURRENTLY / NOW',
    nowLogs: [
      { key: 'LEARNING:', value: 'C programming, memory fundamentals & algorithms' },
      { key: 'EXPLORING:', value: 'Open-source tooling & backend architecture' },
      { key: 'BUILDING:', value: 'Python CLI utilities & responsive web tools' },
    ] satisfies NowLogEntry[],
  },

  contact: {
    callout: 'OPEN FOR OPEN-SOURCE COLLABS & TECHNICAL BUILDS.',
    email: 'gavesh730@gmail.com',
    links: [
      {
        label: 'GITHUB',
        handle: 'github.com/gavesh07',
        url: 'https://github.com/gavesh07',
      },
      {
        label: 'LINKEDIN',
        handle: 'linkedin.com/in/gavesh37',
        url: 'https://www.linkedin.com/in/gavesh37',
      },
    ] satisfies ContactLink[],
  },

  footer: {
    copyright: '© 2026 GAVESH',
    stackCredit: 'REACT / VITE / TAILWIND / GSAP / LENIS',
    backToTop: 'BACK TO TOP',
  },
} as const;
