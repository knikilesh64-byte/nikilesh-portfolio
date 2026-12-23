/**
 * Central portfolio data — generated from Nikilesh K's resume and provided contact details.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Nikilesh K',
  displayName: 'Nikilesh K',
  firstName: 'NIKILESH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A NIKILESH ORIGINAL',
  role: 'ECE & Data Science Student',
  tagline: ['ECE · Data Science', 'Python · ML', 'Digital Design'],
  intro:
    'Third-year B.Tech student in Electronics and Communication Engineering specializing in Data Science at SRM Institute of Science and Technology, Tiruchirappalli. Building Python and Flask face-recognition systems, Streamlit fraud detection apps, and Verilog HDL digital designs.',
  location: 'Palani, Tamil Nadu',
  email: 'nikilesh4586@gmail.com',
  altEmail: 'nk0945@srmist.edu.in',
  phone: '+91 63799 19190',
  links: {
    linkedin: 'https://www.linkedin.com/in/nikilesh-k-0bb4b2343',
    github: 'https://github.com/knikilesh64-byte',
  },
  resumePdf: '/assets/Nikilesh_K_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.png',
    srcSet: '/assets/portrait-420.png 420w, /assets/portrait-720.png 720w, /assets/portrait-1100.png 1100w',
    alt: 'Portrait of Nikilesh K',
  },
  interests: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Semiconductor Packaging'],
};

export const education = [
  {
    school: 'SRM Institute of Science and Technology (SRMIST)',
    place: 'Tiruchirappalli',
    degree: 'B.Tech — Electronics and Communication Engineering (Data Science)',
    period: '2024 – 2028',
    score: '70%',
  },
  {
    school: 'PRG Velappanaidu Matric Hr Sec School',
    place: 'Palani',
    degree: 'Class XII — Computer Science',
    period: '2023 – 2024',
    score: '82%',
  },
  {
    school: 'PRG Velappanaidu Matric Hr Sec School',
    place: 'Palani',
    degree: 'Class X',
    period: '2021 – 2022',
    score: '80%',
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't linked — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'lock' | 'circuit' | 'vision' | 'web';
};

export const projects: Project[] = [
  {
    id: 'smart-attendance',
    title: 'Smart Students Attendance System',
    year: '2026',
    genre: 'Web • Computer Vision • Python',
    logline: 'A web-based attendance management system that recognizes students’ faces and marks attendance automatically.',
    stack: ['Python', 'Flask', 'Face Recognition'],
    build: [
      'Led development of a web-based Smart Student Attendance Management System using Python and Flask (Nov 2026 – Present).',
      'Implemented face recognition to identify students and mark attendance automatically, reducing manual work and improving tracking efficiency.',
    ],
    features: [
      'Automated face recognition identification',
      'Web-based attendance tracking dashboard',
      'Built with Python and Flask',
      'Reduces manual roll-call effort',
    ],
    metrics: [
      { value: 'Lead', label: 'role on the project' },
      { value: 'Flask', label: 'Python web backend' },
      { value: 'Auto', label: 'face-based marking' },
      { value: '2026', label: 'Nov 2026 – Present' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'vision',
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    year: '2026',
    genre: 'AI / ML • Data Science • Streamlit',
    logline: 'An interactive credit card fraud detection system built with Streamlit and machine learning concepts.',
    stack: ['Python', 'Streamlit', 'Machine Learning', 'VS Code'],
    build: [
      'Developed a credit card fraud detection system using Streamlit for interactive analysis.',
      'Built and iterated on the application workflow in VS Code, applying Python and machine learning fundamentals.',
    ],
    features: [
      'Interactive Streamlit web interface',
      'Fraud detection workflow in Python',
      'Grounded in ML & deep learning concepts',
      'Developed using VS Code',
    ],
    metrics: [
      { value: 'ML', label: 'fraud detection focus' },
      { value: 'App', label: 'Streamlit interface' },
      { value: 'Py', label: 'Python implementation' },
      { value: 'VS', label: 'built in VS Code' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'shield',
  },
  {
    id: 'fsm-digital-lock',
    title: 'FSM-Based Digital Lock',
    year: '2026',
    genre: 'VLSI • Digital Logic • Verilog HDL',
    logline: 'A finite-state-machine digital lock featuring a failed-attempt counter and three-strike lockout.',
    stack: ['Verilog HDL', 'FSM Design', 'Digital Counter'],
    build: [
      'Designed and simulated an FSM-based digital lock using Verilog HDL (Nov 2026 – Present).',
      'Implemented password verification to unlock on valid entry, a counter to track failed attempts, automatic lockout after three consecutive failures, and lock reset support.',
    ],
    features: [
      'FSM-driven unlock state transitions',
      'Incorrect password attempt counter',
      'Lockout after 3 consecutive failed attempts',
      'Supported reset mechanism',
    ],
    metrics: [
      { value: '3', label: 'failed-attempt limit' },
      { value: 'FSM', label: 'state-machine design' },
      { value: 'HDL', label: 'Verilog simulation' },
      { value: '2026', label: 'Nov 2026 – Present' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'lock',
  },
  {
    id: 'irrigation-system',
    title: 'Synchronous Counter Irrigation',
    year: '2025',
    genre: 'Digital Electronics • Control Systems',
    logline: 'A synchronous counter-controlled irrigation system designed for structured digital timing control.',
    stack: ['Synchronous Counter', 'Digital Logic'],
    build: [
      'Designed a synchronous counter-controlled irrigation system (Aug 2025 – Present).',
      'Developed automated irrigation control logic driven by a synchronous counter.',
    ],
    features: [
      'Synchronous counter timing architecture',
      'Structured irrigation control states',
      'Hardware-oriented digital design',
    ],
    metrics: [
      { value: 'Sync', label: 'counter-controlled logic' },
      { value: 'ECE', label: 'core electronics build' },
      { value: '2025', label: 'Aug 2025 – Present' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'circuit',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    year: '2026',
    genre: 'Web • Design • Engineering',
    logline: 'This cinematic, streaming-inspired personal portfolio showcasing projects, journey, and credentials.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    build: [
      'Led development of a personal portfolio website (Dec 2026 – Present) presented as an interactive series.',
      'Organized projects, academic milestones, technical skills, and certificates into a clean, single-source data layout.',
    ],
    features: [
      'Cinematic streaming-series interface',
      'Profile-based viewing order',
      'Interactive project & resume overlays',
      'Responsive desktop & mobile layout',
    ],
    metrics: [
      { value: 'Lead', label: 'developer role' },
      { value: '5', label: 'featured originals' },
      { value: '2026', label: 'Dec 2026 – Present' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'web',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'lead-attendance',
    title: 'Lead Developer',
    org: 'Smart Attendance System',
    detail: 'Led development of a web-based face-recognition attendance system using Python and Flask.',
    laurel: 'Team Lead',
  },
  {
    id: 'fdai-internship',
    title: 'Internship Certified',
    org: 'FDAI · Jun 2026',
    detail: 'Completed and earned the Internship Certificate from FDAI.',
    laurel: 'Internship',
  },
  {
    id: 'multi-domain',
    title: '5 Original Builds',
    org: 'AI/ML • Web • Hardware',
    detail: 'Built projects spanning Python/Flask, Streamlit ML, Verilog HDL FSM design, and synchronous digital control.',
    laurel: 'Builder',
  },
  {
    id: 'lead-portfolio',
    title: 'Lead Developer',
    org: 'Portfolio Website',
    detail: 'Directed and launched this personal streaming-inspired portfolio (Dec 2026 – Present).',
    laurel: 'Creator',
  },
  {
    id: 'four-certs',
    title: '4 Certificates',
    org: 'FDAI • Coursera • HackerRank • MATLAB',
    detail: 'Verified credentials across internship training, Semiconductor Packaging, Python, and MATLAB.',
    laurel: 'Certified',
  },
];

export type Certification = { issuer: string; name: string; date?: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'FDAI', name: 'Internship Certificate', date: 'Jun 2026' },
  { issuer: 'Coursera', name: 'Semiconductor Packaging', date: 'Nov 2025' },
  { issuer: 'HackerRank', name: 'Python', date: 'Dec 2026' },
  { issuer: 'MATLAB', name: 'Matlab', date: 'May 2026' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Python leads the stack',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'C', mono: 'C' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & ML',
    subtitle: 'Data science & intelligent systems',
    skills: [
      { name: 'Artificial Intelligence', mono: 'Ai' },
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Deep Learning', mono: 'Dl' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Web & Apps',
    subtitle: 'Turning models into apps',
    skills: [
      { name: 'Flask', mono: 'Fl' },
      { name: 'Streamlit', mono: 'St' },
      { name: 'Face Recognition', mono: 'Fr' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured data & queries',
    skills: [{ name: 'SQL', mono: 'Sq' }],
  },
  {
    id: 'hardware',
    title: 'ECE & Digital Design',
    subtitle: 'Logic, simulation & hardware',
    skills: [
      { name: 'Verilog HDL', mono: 'Vh' },
      { name: 'FSM Design', mono: 'Fs' },
      { name: 'Synchronous Counters', mono: 'Sc' },
      { name: 'MATLAB', mono: 'Mt' },
      { name: 'Semiconductor Packaging', mono: 'Sp' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Everyday development workflow',
    skills: [
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or education on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Smart Students Attendance System', 'Credit Card Fraud Detection', 'HackerRank Python Certificate'],
  Flask: ['Smart Students Attendance System'],
  Streamlit: ['Credit Card Fraud Detection'],
  'Face Recognition': ['Smart Students Attendance System'],
  'Machine Learning': ['Credit Card Fraud Detection', 'B.Tech ECE (Data Science)'],
  'Deep Learning': ['Listed on resume'],
  'Artificial Intelligence': ['Listed on resume'],
  'Verilog HDL': ['FSM-Based Digital Lock'],
  'FSM Design': ['FSM-Based Digital Lock'],
  'Synchronous Counters': ['Synchronous Counter Irrigation'],
  MATLAB: ['MATLAB Certificate (May 2026)'],
  'Semiconductor Packaging': ['Coursera Certificate (Nov 2025)'],
  'VS Code': ['Credit Card Fraud Detection'],
  GitHub: ['Resume skills & tooling'],
  SQL: ['Resume databases skill'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2024',
    synopsis: 'School years at PRG Velappanaidu Matric Hr Sec School, building strong fundamentals in Computer Science.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Class X',
        description: 'Completed Class X at PRG Velappanaidu Matric Hr Sec School with 80%.',
        tags: ['School', '80%'],
        runtime: '2021 – 2022',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Class XII · Computer Science',
        description: 'Focused on Computer Science in Class XII at PRG Velappanaidu Matric Hr Sec School, scoring 82%.',
        tags: ['Computer Science', '82%'],
        runtime: '2023 – 2024',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: ECE & Data Science',
    period: '2024 – 2028',
    synopsis: 'B.Tech in Electronics and Communication Engineering specializing in Data Science at SRMIST, Tiruchirappalli.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Undergraduate',
        description: 'Third-year B.Tech student in ECE (Data Science) at SRM Institute of Science and Technology (70%).',
        tags: ['SRMIST', 'ECE', 'Data Science'],
        runtime: '2024 – 2028',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: 'Hardware Meets Code',
    period: '2025 – 2026',
    synopsis: 'Bridging digital electronics, semiconductor fundamentals, MATLAB, and internship training.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Synchronous Control',
        description: 'Designed and developed the Synchronous Counter-Controlled Irrigation System.',
        tags: ['Digital Electronics', 'Counter'],
        runtime: 'Aug 2025 – Present',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'Semiconductor Packaging',
        description: 'Completed the Semiconductor Packaging certification on Coursera.',
        tags: ['Coursera', 'Hardware'],
        runtime: 'Nov 2025',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'MATLAB & Internship',
        description: 'Earned the MATLAB certificate (May 2026) and the FDAI Internship Certificate (Jun 2026).',
        tags: ['MATLAB', 'FDAI', 'Internship'],
        runtime: 'May – Jun 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Shipping Originals',
    period: 'Late 2026',
    synopsis: 'A sprint of real systems across face recognition, ML apps, Verilog HDL, and this portfolio.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Smart Attendance',
        description: 'Led development of a Python and Flask attendance system powered by face recognition.',
        tags: ['Python', 'Flask', 'Face Recognition'],
        runtime: 'Nov 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Digital Lock',
        description: 'Designed and simulated an FSM-based digital lock in Verilog HDL with a 3-attempt lockout counter.',
        tags: ['Verilog HDL', 'FSM'],
        runtime: 'Nov 2026 – Present',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'Fraud Detection & Portfolio',
        description: 'Built the Streamlit Credit Card Fraud Detection app, earned HackerRank Python certification, and led this Portfolio Website.',
        tags: ['Streamlit', 'HackerRank', 'Portfolio'],
        runtime: 'Dec 2026 – Present',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Flagship web app', title: 'Smart Attendance', detail: 'Python, Flask & face recognition', palette: crimson },
  { label: 'ML application', title: 'Fraud Detection', detail: 'Built with Streamlit & Python', palette: amber },
  { label: 'Hardware build', title: 'FSM Digital Lock', detail: 'Verilog HDL · 3-attempt lockout', palette: ocean },
  { label: 'Digital control', title: 'Irrigation System', detail: 'Synchronous counter design', palette: jade },
  { label: 'Degree', title: 'ECE · Data Science', detail: 'SRMIST, Tiruchirappalli (2024–2028)', palette: violet },
  { label: 'Internship', title: 'FDAI Certified', detail: 'Internship Certificate · Jun 2026', palette: amber },
  { label: 'Core language', title: 'Python', detail: 'HackerRank certified · Dec 2026', palette: crimson },
  { label: 'Hardware course', title: 'Semiconductors', detail: 'Packaging · Coursera (Nov 2025)', palette: ocean },
  { label: 'Simulation tool', title: 'MATLAB', detail: 'Certified · May 2026', palette: jade },
  { label: 'Latest premiere', title: 'This Portfolio', detail: 'Lead Developer · Dec 2026', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · ECE',
    lines: ['Specializing in Data Science', 'SRMIST, Tiruchirappalli · 2024 – 2028'],
    chips: ['70%', 'Third Year'],
  },
  {
    kicker: 'Skills',
    title: 'Code & Circuits.',
    lines: ['Python, C, C++, SQL · AI, ML & Deep Learning', 'Flask, Streamlit · Verilog HDL, MATLAB, GitHub, VS Code'],
    chips: ['Python', 'C', 'C++', 'SQL', 'AI / ML', 'Verilog HDL'],
  },
  {
    kicker: 'AI & Web Builds',
    title: 'Two Python Apps',
    lines: ['Smart Students Attendance System — Python, Flask & Face Recognition', 'Credit Card Fraud Detection — Streamlit & ML'],
  },
  {
    kicker: 'Digital Systems',
    title: 'Hardware Logic',
    lines: ['FSM-Based Digital Lock — Verilog HDL & failed-attempt counter', 'Synchronous Counter-Controlled Irrigation System'],
  },
  {
    kicker: 'Certificates',
    title: '4 Credentials',
    lines: ['Internship Certificate (FDAI · Jun 2026)', 'Semiconductor Packaging (Coursera · Nov 2025)', 'Python (HackerRank · Dec 2026) · MATLAB (May 2026)'],
  },
  {
    kicker: 'Latest',
    title: 'Portfolio Website',
    lines: ['Lead Developer · Dec 2026 – Present', 'Based in Palani, Tamil Nadu'],
  },
];

export type ProfileId = 'nikilesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'nikilesh',
    name: 'Nikilesh',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, certificates & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & hardware first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2025–2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Highlights', meta: `${achievements.length} Moments • ${certifications.length} Certificates`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
