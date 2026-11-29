import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Python 3', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      'React',
      'Ionic',
      'Node.js',
      'Express.js',
      'Socket.IO',
      'Prisma ORM',
      'Recharts',
      'Pandas',
      'Seaborn',
      'Plotly',
    ],
  },
  {
    title: 'Tools & DevOps',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions (CI/CD)',
      'PostgreSQL',
      'MySQL',
      'Linux',
      'Windows System Administration',
      'JupyterLab',
    ],
  },
];
