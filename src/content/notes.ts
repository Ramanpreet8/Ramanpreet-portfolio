import type { FieldNote } from '../types/portfolio';

export const notes: FieldNote[] = [
  {
    id: 'esp-symposium',
    date: 'Dec 2026',
    badge: 'Research Symposium',
    title: 'Presenting "From Bits to Qubits" at the CUNY ESP Symposium',
    description:
      'Under the mentorship of Prof. Marcos Pinto in the Emerging Scholars Program (ESP), I am researching how classical computing principles map onto quantum architectures. I evaluated 14 quantum computing claims against published academic literature to distinguish functional models from theoretical hype, and will be presenting the technical abstract and poster presentation at the upcoming December 2026 CUNY ESP Symposium.',
    keyReflection:
      'Critically evaluating quantum systems claims against published academic literature reinforces that rigorous verification must always precede implementation when separating genuine computing advances from theoretical speculation.',
    tags: ['Quantum Systems', 'Undergraduate Research', 'Systems Analysis', 'Literature Review'],
  },
  {
    id: 'mlh-hack-day',
    date: 'MLH Hack Day',
    badge: 'Hackathon',
    title: 'Shipping a Real-Time Multiplayer Quiz in Under 7 Hours',
    description:
      'Competed at MLH Hack Day @ CityTech in a team of 2, co-building and deploying a real-time multiplayer educational quiz platform in under 7 hours. I personally built the QR code player onboarding, /api/quizzes dataset API integration, Socket.IO room management, and synchronized countdown timers.',
    keyReflection:
      'High-pressure sprints demand ruthless prioritization. Designing strict shared TypeScript contracts between client and server upfront maintained synchronized game state across clients during the live demo.',
    tags: ['REST API', 'Socket.IO', 'TypeScript', 'Rapid Prototyping'],
  },
  {
    id: 'ttp-residency',
    date: 'June 2026',
    badge: 'Residency',
    title: 'NYC Tech Talent Pipeline (TTP) Residency & Bootcamp',
    description:
      'Selected for an intensive 12-week full-stack development residency. Completed training covering data analysis and visualization in JupyterLab, security incident response, Linux/Windows system administration, and team-based Git workflows.',
    keyReflection:
      'Gained deep appreciation for systems-level administration and defensive security alongside product engineering. Clean CI/CD hygiene and modular code make team velocity possible.',
    tags: ['Full-Stack', 'Cybersecurity', 'Linux Administration', 'Team Git'],
  },
];
