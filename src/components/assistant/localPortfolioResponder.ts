import { certifications } from '../../content/certifications';
import { notes } from '../../content/notes';
import { profile } from '../../content/profile';
import { projects } from '../../content/projects';
import { skillCategories } from '../../content/skills';
import type { PortfolioToolCall } from '../../context/PortfolioActionsContext';

export interface AssistantResponse {
  reply: string;
  toolCalls: PortfolioToolCall[];
}

export function runLocalGroundedAssistant(query: string): AssistantResponse {
  const q = query.toLowerCase();
  const toolCalls: PortfolioToolCall[] = [];
  const replies: string[] = [];

  // Theme switching
  for (const theme of ['indigo', 'emerald', 'amber', 'cyan'] as const) {
    if (q.includes(theme) || (theme === 'amber' && q.includes('yellow'))) {
      toolCalls.push({ name: 'set_theme', args: { theme } });
      replies.push(`Switched the live colour theme to ${theme === 'amber' ? 'Yellow' : theme}.`);
    }
  }

  // Day / Night mode switching
  if (/\b(light|day)\s*mode\b|\bdaylight\b|\bswitch to day\b|\bswitch to light\b/.test(q)) {
    toolCalls.push({ name: 'set_mode', args: { mode: 'light' } });
    replies.push('Switched to Day (light) mode.');
  } else if (/\b(dark|night)\s*mode\b|\bswitch to night\b|\bswitch to dark\b/.test(q)) {
    toolCalls.push({ name: 'set_mode', args: { mode: 'dark' } });
    replies.push('Switched to Night (dark) mode.');
  }

  // 3D Scene switching
  if (q.includes('bloch') || q.includes('qubit') || q.includes('quantum scene')) {
    toolCalls.push({ name: 'switch_scene', args: { scene: 'bloch' } });
    replies.push('Switched the 3D background to the Qubit / Bloch sphere scene.');
  } else if (q.includes('shield') || q.includes('security scene')) {
    toolCalls.push({ name: 'switch_scene', args: { scene: 'shield' } });
    replies.push('Switched the 3D background to the Security Shield scene.');
  } else if (q.includes('scatter') || q.includes('data scene')) {
    toolCalls.push({ name: 'switch_scene', args: { scene: 'scatter' } });
    replies.push('Switched the 3D background to the Data Scatter Field scene.');
  } else if (q.includes('schema') || q.includes('database scene')) {
    toolCalls.push({ name: 'switch_scene', args: { scene: 'schema' } });
    replies.push('Switched the 3D background to the Database Schema Graph scene.');
  } else if (q.includes('network scene')) {
    toolCalls.push({ name: 'switch_scene', args: { scene: 'network' } });
    replies.push('Switched the 3D background to the Real-Time Network scene.');
  }

  // Resume
  if (q.includes('resume') || q.includes('cv')) {
    toolCalls.push({ name: 'open_resume', args: {} });
    replies.push(`Opened my resume (${profile.resumeUrl}).`);
  }

  // Project-specific & domain queries
  if (
    q.includes('backend') ||
    q.includes('nutribloom') ||
    q.includes('postgres') ||
    q.includes('prisma') ||
    q.includes('jest') ||
    q.includes('usda')
  ) {
    const nb = projects.find((p) => p.id === 'nutribloom')!;
    toolCalls.push({ name: 'open_project', args: { id: 'nutribloom' } });
    replies.push(
      `Here is ${nb.title}: ${nb.role} Built with ${nb.tags.join(', ')}, featuring 12 passing Jest/Supertest integration tests across 4 suites.`
    );
  } else if (
    q.includes('socket') ||
    q.includes('real-time') ||
    q.includes('realtime') ||
    q.includes('quiz') ||
    q.includes('hackathon') ||
    q.includes('mlh') ||
    q.includes('educational game')
  ) {
    const game = projects.find((p) => p.id === 'educational-game')!;
    toolCalls.push({ name: 'open_project', args: { id: 'educational-game' } });
    replies.push(
      `Here is ${game.title}: ${game.description} ${game.role}`
    );
  } else if (
    q.includes('air pollution') ||
    q.includes('asthma') ||
    q.includes('pm2.5') ||
    q.includes('pandas') ||
    q.includes('data analysis')
  ) {
    const air = projects.find((p) => p.id === 'air-pollution')!;
    toolCalls.push({ name: 'open_project', args: { id: 'air-pollution' } });
    replies.push(
      `Here is ${air.title}: ${air.caseStudy.result}`
    );
  } else if (q.includes('project')) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'projects' } });
    replies.push(
      `My 3 featured projects are: (1) Live Interactive Educational Game (Socket.IO/TypeScript), (2) NutriBloom (React 19, Express, PostgreSQL, Prisma), and (3) Air Pollution & Public Health Data Analysis (Python/Pandas).`
    );
  } else if (
    q.includes('gpa') ||
    q.includes('city tech') ||
    q.includes('cuny') ||
    q.includes('education') ||
    q.includes('degree') ||
    q.includes('about') ||
    q.includes('who are you')
  ) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'about' } });
    replies.push(
      `I'm ${profile.name}, a B.Tech in Computer Systems Technology student at CUNY City Tech (Expected Spring 2028, ${profile.about.gpa.value} GPA · High Honors). I'm a fellow in the NYC Tech Talent Pipeline (Cohort 3) and an undergraduate quantum computing researcher in the Emerging Scholars Program (ESP).`
    );
  } else if (q.includes('quantum') || q.includes('esp') || q.includes('ttp') || q.includes('update') || q.includes('field note')) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'updates' } });
    replies.push(
      `Field notes cover: ${notes.map((n) => `${n.title} (${n.date})`).join('; ')}.`
    );
  } else if (q.includes('skill') || q.includes('stack') || q.includes('cert') || q.includes('codepath') || q.includes('teex')) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'skills' } });
    const langs = skillCategories[0].items.join(', ');
    const certs = certifications.map((c) => c.name).join(', ');
    replies.push(
      `Languages: ${langs}. Certifications: ${certs}.`
    );
  } else if (q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('github') || q.includes('internship')) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'contact' } });
    replies.push(
      `I'm seeking Spring or Summer 2027 SWE internships in NYC. You can reach me at ${profile.email}, on GitHub (${profile.githubUrl}), or on LinkedIn.`
    );
  } else if (q.includes('home') || q.includes('top')) {
    toolCalls.push({ name: 'scroll_to_section', args: { section: 'home' } });
    replies.push('Scrolled back to the top.');
  }

  if (replies.length === 0) {
    return {
      reply:
        "I can answer questions about Ramanpreet's projects (Educational Game, NutriBloom, Air Pollution Analysis), CUNY City Tech education (3.73 GPA), TTP/ESP programs, skills, and certifications—or control the site (e.g. 'show me your backend work', 'switch to emerald', 'day mode', 'open resume').",
      toolCalls: [],
    };
  }

  return {
    reply: replies.join(' '),
    toolCalls,
  };
}
