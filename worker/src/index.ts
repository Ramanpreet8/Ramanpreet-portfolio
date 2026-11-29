export interface Env {
  GEMINI_API_KEY: string;
  ALLOWED_ORIGIN?: string;
  GEMINI_MODEL?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map<string, number[]>();

const PORTFOLIO_SYSTEM_PROMPT = `You are Ramanpreet Singh's portfolio assistant. Answer ONLY using the verified portfolio facts below. Never invent projects, metrics, dates, companies, or experience. If something is not in these facts, say you do not have that information.

FACTS:
- Name: Ramanpreet Singh (NYC). Seeking Spring / Summer 2027 SWE Internships.
- Education: B.Tech in Computer Systems Technology at CUNY City Tech (Expected Spring 2028), 3.73 Cumulative GPA (High Honors).
- Fellowships & Programs: NYC Tech Talent Pipeline (Cohort 3, 12-week full-stack residency, June 2026); Emerging Scholars Program (ESP) undergraduate quantum computing research ("From Bits to Qubits", mentored by Prof. Marcos Pinto, evaluated 14 quantum computing claims against published academic literature, Dec 2026 CUNY ESP Symposium).
- Projects:
  1. id="educational-game" | Live Interactive Educational Game (MLH Hack Day @ CityTech, team of 2, under 7 hours): React 18, TypeScript, Node.js, Express, Socket.IO, REST API (/api/quizzes). Co-developer; built QR onboarding, /api/quizzes integration, Socket.IO room management, synchronized server-authoritative game timer with monotonic sequence numbers.
  2. id="nutribloom" | NutriBloom — Full-Stack Nutrition Tracking Platform (Live Demo: https://nutribloom8.netlify.app/login): React 19, Ionic, Express, PostgreSQL, Prisma ORM, Recharts, Passport.js JWT, Jest/Supertest (12 integration tests passing across 4 suites), USDA FoodData Central API. Backend & DB lead for 5-person prototype; sole developer for extended platform.
  3. id="air-pollution" | Air Pollution & Public Health Data Analysis: Python, Pandas, NumPy, SciPy, Seaborn, Plotly, JupyterLab. Sole analyst; reconciled 19,827 air-quality and 48 health records across 42 NYC neighborhoods (n = 168), fixed borough/neighborhood double-counting bug, found r = 0.28 (p < 0.001), Bronx pediatric asthma ED rates 3.8x Staten Island's, PM2.5 dropped ~40% (2009-2024).
- Skills: Languages (Python 3, JavaScript ES6+, TypeScript, Java, SQL, HTML5, CSS3); Frameworks (React, Ionic, Node.js, Express.js, Socket.IO, Prisma ORM, Recharts, Pandas, Seaborn, Plotly); Tools/DevOps (Git, GitHub, GitHub Actions CI/CD, PostgreSQL, MySQL, Linux, Windows System Administration, JupyterLab).
- Certifications: CodePath AI110 (AI Engineering & RAG), CodePath WEB101 (Web Dev), TEEX / DHS-FEMA InfoSec Basics.
- Contact: Email r.preet01@outlook.it, GitHub https://github.com/Ramanpreet8, LinkedIn https://www.linkedin.com/in/ramanpreet-singh-524448386/, Resume: assets/Ramanpreet_Singh_Resume.pdf.

TOOL USAGE:
- When the user asks to see work, projects, sections, resume, themes, day/night mode, or 3D scenes, call the appropriate tool(s) AND provide a concise, helpful reply.
- Example: "show me your backend work" -> call open_project(id="nutribloom").`;

const TOOL_DECLARATIONS = [
  {
    name: 'scroll_to_section',
    description: 'Scroll smoothly to a section on the portfolio page.',
    parameters: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: ['home', 'projects', 'about', 'updates', 'skills', 'contact'],
        },
      },
      required: ['section'],
    },
  },
  {
    name: 'open_project',
    description: 'Scroll to projects, expand a project case study, and switch the 3D scene.',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          enum: ['educational-game', 'nutribloom', 'air-pollution'],
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'set_theme',
    description: 'Switch the live colour theme.',
    parameters: {
      type: 'object',
      properties: {
        theme: {
          type: 'string',
          enum: ['indigo', 'emerald', 'amber', 'rose'],
        },
      },
      required: ['theme'],
    },
  },
  {
    name: 'set_mode',
    description: 'Switch between day (light) and night (dark) mode.',
    parameters: {
      type: 'object',
      properties: {
        mode: {
          type: 'string',
          enum: ['light', 'dark'],
        },
      },
      required: ['mode'],
    },
  },
  {
    name: 'switch_scene',
    description: 'Switch the background 3D scene.',
    parameters: {
      type: 'object',
      properties: {
        scene: {
          type: 'string',
          enum: ['network', 'schema', 'scatter', 'shield', 'bloch'],
        },
      },
      required: ['scene'],
    },
  },
  {
    name: 'open_resume',
    description: 'Open Ramanpreet Singh resume PDF in a new tab.',
    parameters: {
      type: 'object',
      properties: {},
    },
  },
];

function getCorsOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin');
  if (!origin) return null;
  const allowed = env.ALLOWED_ORIGIN || 'https://ramanpreet8.github.io';
  if (
    origin === allowed ||
    origin.startsWith('http://localhost:') ||
    origin.startsWith('http://127.0.0.1:')
  ) {
    return origin;
  }
  return null;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const corsOrigin = getCorsOrigin(request, env);
    const corsHeaders: Record<string, string> = {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      ...(corsOrigin ? { 'Access-Control-Allow-Origin': corsOrigin } : {}),
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Please wait a minute and try again.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60', ...corsHeaders },
        }
      );
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Server AI key not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    let body: { messages?: ChatMessage[] };
    try {
      body = (await request.json()) as { messages?: ChatMessage[] };
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    const messages = (body.messages ?? []).slice(-8);
    if (messages.length === 0) {
      return new Response(JSON.stringify({ error: 'No messages provided' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;

    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content.slice(0, 1000) }],
    }));

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }] },
        contents,
        tools: [{ functionDeclarations: TOOL_DECLARATIONS }],
      }),
    });

    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: 'Upstream AI request failed' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    const data = (await upstream.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{
            text?: string;
            functionCall?: { name: string; args?: Record<string, string> };
          }>;
        };
      }>;
    };

    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const replyText = parts
      .filter((p) => typeof p.text === 'string')
      .map((p) => p.text)
      .join('\n')
      .trim();

    const toolCalls = parts
      .filter((p) => p.functionCall)
      .map((p) => ({
        name: p.functionCall!.name,
        args: p.functionCall!.args ?? {},
      }));

    return new Response(
      JSON.stringify({
        reply:
          replyText ||
          (toolCalls.length > 0
            ? 'Done — updated the page for you.'
            : 'Ask me about my projects, skills, education, or ask me to switch themes or 3D scenes.'),
        toolCalls,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    );
  },
};
