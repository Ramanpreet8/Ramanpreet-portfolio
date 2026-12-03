import type { ProfileData } from '../types/portfolio';

export const profile: ProfileData = {
  name: 'Ramanpreet Singh',
  logoText: 'RS',
  title: 'Full-Stack Software Engineer',
  statusPill: 'Seeking Spring / Summer 2027 SWE Internships · NYC',
  eyebrow: 'Full-Stack Software Engineer | React, TypeScript, Node.js & PostgreSQL',
  headlinePrefix: 'Building Full-Stack Systems, Real-Time Apps, and ',
  headlineEmphasis: 'Data Pipelines.',
  lead: 'Computer Systems Technology student at CUNY City Tech (3.73 GPA) building full-stack applications, backend systems, and data-driven software.',
  resumeUrl: 'assets/Ramanpreet_Singh_Resume.pdf',
  email: 'r.preet01@outlook.it',
  githubUrl: 'https://github.com/Ramanpreet8',
  linkedinUrl: 'https://www.linkedin.com/in/ramanpreet-singh-524448386/',
  whatIBring: [
    {
      badge: 'Full-Stack Development',
      description:
        'Building responsive web applications in React and TypeScript with component-driven state architecture.',
    },
    {
      badge: 'Backend Engineering',
      description:
        'Architecting Node.js/Express APIs and real-time Socket.IO communication with shared data contracts.',
    },
    {
      badge: 'Database Design & Testing',
      description:
        'Structuring relational schemas in PostgreSQL with Prisma ORM; authoring automated Jest/Supertest suites.',
    },
    {
      badge: 'Python Data Analysis',
      description:
        'Extracting, reconciling, and validating municipal datasets using Pandas, NumPy, and Seaborn.',
    },
  ],
  about: {
    eyebrow: 'About Me',
    heading: 'Turning ideas into functional software',
    paragraphs: [
      'I am a Computer Systems Technology student at CUNY City Tech (3.73 GPA, expected 06/2028) focused on full-stack development, backend systems, and data-driven software using React, TypeScript, Node.js, Express, PostgreSQL, Prisma, and Python.',
      'I completed the NYC Tech Talent Pipeline Residency (06/2026) and conducted undergraduate research in the Emerging Scholars Program (ESP, 10/2026 – 12/2026) under Prof. Marcos Pinto, evaluating 14 quantum computing claims and presenting systems-level findings at the December 2026 CUNY ESP Symposium.',
    ],
    whyThisMajorHeading: 'Why this major',
    whyThisMajorText:
      'My interest in software began with freeCodeCamp videos after high school, watching developers build real projects from scratch until I wanted to create my own. That curiosity led me to Computer Systems Technology at City Tech. What drew me to this major is its end-to-end focus: software development, database architecture, and systems security. Through academic coursework and the NYC Tech Talent Pipeline residency, I have enjoyed connecting all three disciplines to build practical, reliable software.',
    photo: {
      src: 'assets/profile.jpg',
      fallbackSrc: 'assets/avatar.svg',
      alt: 'Ramanpreet Singh',
      location: 'New York, NY',
    },
    gpa: {
      value: '3.73',
      label: 'Cumulative GPA',
      sub: 'CUNY CityTech · High Honors',
    },
    degree: {
      label: 'Degree',
      value: 'B.Tech in Computer Systems Technology',
      sub: 'Expected 06/2028',
    },
    fellowships: {
      label: 'Fellowships & Programs',
      value: 'NYC Tech Talent Pipeline Residency (06/2026)',
      sub: 'Emerging Scholars Program — Quantum Research (10/2026 – 12/2026)',
    },
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Let’s connect',
    description:
      'I’m seeking Software Engineering internships for Spring or Summer 2027. Feel free to reach out.',
  },
  footerLocation: 'New York, NY',
};
