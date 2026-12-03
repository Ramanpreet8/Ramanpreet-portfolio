import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Python 3', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Ionic', 'Recharts', 'Responsive Design', 'Semantic HTML', 'Flexbox'],
  },
  {
    title: 'Backend & Databases',
    items: ['Express.js', 'REST APIs', 'Prisma ORM', 'PostgreSQL', 'MySQL'],
  },
  {
    title: 'Data Analysis & Visualization',
    items: [
      'Pandas',
      'NumPy',
      'SciPy',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Jupyter Notebook / JupyterLab',
    ],
  },
  {
    title: 'Core CS & Collaboration',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'Debugging & Refactoring',
      'Open-Source Workflows',
    ],
  },
  {
    title: 'Tools & DevOps',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions (CI/CD)',
      'VS Code',
      'Linux',
      'Windows',
      'macOS System Administration',
    ],
  },
];
