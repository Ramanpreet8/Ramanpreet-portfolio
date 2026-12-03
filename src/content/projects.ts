import type { ProjectItem } from '../types/portfolio';

export const projects: ProjectItem[] = [
  {
    id: 'educational-game',
    badge: 'MLH Hack Day',
    title: 'Live Interactive Educational Game',
    description:
      'A real-time multiplayer quiz platform built in a team of 2 in under 7 hours at MLH Hack Day @ CityTech, featuring instant QR onboarding, live room management, REST quiz API integration, and synchronized game timers.',
    role: 'Co-developer (team of 2) — personally built the dynamic QR code onboarding, /api/quizzes dataset integration, Socket.IO room management, and synchronized game timer.',
    tags: ['React 18', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'REST API'],
    githubUrl: 'https://github.com/Ramanpreet8/Live-interactive-educational-game',
    media: {
      src: 'assets/quiz-demo.gif',
      alt: 'Live Interactive Educational Game Gameplay Walkthrough',
      width: 840,
      height: 520,
      caption:
        'Gameplay Walkthrough: Topic Selection, Host Lobby, Instant QR Join, Authoritative Timer, & Leaderboards',
    },
    caseStudy: {
      problem:
        'Classroom and hackathon trivia tools often demand cumbersome account creation or suffer from noticeable state lag between host projector displays and mobile player phones. The challenge was building and shipping a lag-free, instant-join multiplayer game within an intense 7-hour hackathon window.',
      architectureHeading: 'Architecture & Decisions',
      architecture:
        'Centralized all game-state transitions in a server-authoritative Socket.IO state machine with end-to-end TypeScript contracts shared between client and server. By disallowing client-side timer manipulation and attaching monotonic sequence numbers to WebSocket events, countdowns and live leaderboards stayed synchronized across devices.',
      hardBugAndTradeoffParagraphs: [
        'Tradeoff: Disallowed clients from running local timers or calculating score increments to prevent race conditions; centralized all transitions in a server-authoritative tick state machine (Lobby → Question → Reveal → Leaderboard → Podium). Hard Bug: Rapid phase shifts caused out-of-order WebSocket packet delivery on mobile browsers. Fixed by attaching monotonic state sequence numbers and broadcasting synchronized server timestamps so countdowns stayed consistent across client devices.',
      ],
      result:
        'Engineered a server-authoritative Socket.IO state machine with shared TypeScript contracts to govern room lifecycles and centralize state transitions on the backend, maintaining synchronized gameplay across concurrent mobile players joining via dynamic QR codes and PINs during the live MLH Hack Day demonstration.',
      whatIdDoDifferently:
        'Add a Redis pub/sub adapter to scale the Socket.IO server horizontally across multiple instances, and cache generated trivia in a KV store to eliminate LLM generation latency during high traffic.',
    },
    technicalEvidence: [
      {
        kind: 'diagram',
        title: '1. System Architecture & Server State Machine',
        mermaid: `flowchart LR
  Host["Host Display (React 18)"] <-->|"WS: host:create, host:start, host:next"| IO["Express + Socket.IO Server"]
  Players["Mobile Players (QR Join)"] <-->|"WS: player:join, player:answer"| IO
  IO -->|"GET /api/quizzes"| JSON[("server/quizzes/*.json")]
  IO --> GM["GameManager (server/game.ts)<br/>Lobby → Question → Reveal → Leaderboard → Podium"]
  GM -->|"room:state + serverNow"| Host
  GM -->|"room:state + private 'you'"| Players`,
      },
      {
        kind: 'code',
        title: '2. Sequence-Number Validation (server/game.ts)',
        code: `socket.on('player:answer', (payload: PlayerAnswerPayload, ack) => {
  const room = this.rooms.get(code);
  if (!room || room.phase !== 'question') {
    return ack?.({ ok: false, error: 'Question not active' });
  }
  if (room.currentQuestionIndex !== payload?.questionIndex) {
    return ack?.({ ok: false, error: 'Question index mismatch' });
  }
  if (room.endsAt && Date.now() > room.endsAt) {
    return ack?.({ ok: false, error: 'Time expired' });
  }
});`,
      },
      {
        kind: 'code',
        title: '3. WebSocket Event Contract (shared/types.ts)',
        code: `// Client → Server: player:answer
{ "code": "K7MP", "playerId": "uuid-v4", "questionIndex": 2, "choice": 1 }

// Server → Room: room:state (clock-synchronized broadcast)
{ "code": "K7MP", "phase": "question", "questionIndex": 2, "endsAt": 1764264020000, "serverNow": 1764264000000 }`,
      },
      {
        kind: 'test',
        title: '4. Verification & Testing',
        command: '$ npx tsc --noEmit && npm run build',
        note: 'Static TypeScript check & Vite production bundle verification + multi-device Socket.IO manual testing (desktop host + mobile QR clients). Note: No automated Jest/Vitest suite is configured in this repository.',
      },
    ],
  },
  {
    id: 'nutribloom',
    badge: 'Full-Stack',
    title: 'NutriBloom — Full-Stack Nutrition Tracking Platform',
    titleHref: 'https://ramanpreet8.github.io/NutriBloom/',
    description:
      'A full-stack nutrition tracking app where users set personalized calorie targets, log multi-item meals, and view historical intake trends.',
    role: 'Led backend and database design for a five-person prototype, then independently added personalized calorie calculations, USDA FoodData Central food search, and historical nutrition charts.',
    tags: ['React 19', 'Ionic', 'Express', 'PostgreSQL', 'Prisma', 'Recharts', 'Jest', 'Passport.js'],
    githubUrl: 'https://github.com/Ramanpreet8/NutriBloom',
    liveDemoUrl: 'https://ramanpreet8.github.io/NutriBloom/',
    media: {
      src: 'assets/nutribloom-dashboard.png',
      alt: 'NutriBloom Live Telemetry Dashboard',
      width: 1024,
      height: 688,
      caption:
        'Live Telemetry Dashboard: Macros over Time, Caloric Tracking, & Daily Recommended Value (DRV) Progress',
    },
    caseStudy: {
      problem:
        'Standard nutrition trackers either impose rigid, one-size-fits-all calorie goals or lock detailed macronutrient breakdown behind steep paywalls. Users needed an accessible, scientifically grounded tool pairing personalized biometric formulas with real USDA nutritional records.',
      architectureHeading: 'Architecture & Engineering',
      architecture:
        'Authored the PostgreSQL schema, Prisma migrations, and core meal-logging endpoints. Designed the React 19/Ionic client, Express API gateway, and Recharts telemetry dashboards; hardened the backend with Passport.js JWT authentication, express-rate-limit, and an idempotent database seeding engine for demo logins.',
      hardBugAndTradeoffParagraphs: [
        'Hard Bug: Multi-item meal logging initially dropped subsequent items due to a premature loop return, and UUID route parameters crashed on Number() conversion. Solved by collecting all created records via Prisma atomic nested writes before responding, fixing UUID string routing, and verifying with 12 Jest/Supertest integration tests. Tradeoff: Live queries to USDA FoodData Central faced upstream DEMO_KEY rate limits; solved by normalizing macro responses in an Express proxy with curated static fallbacks.',
      ],
      result:
        'Fixed partial meal-logging failures with atomic Prisma transactions (verified by 12 Jest and Supertest integration tests), secured accounts with Passport.js JWT authentication and rate limiting, and deployed to GitHub Pages and Render with a write-protected demo account.',
      whatIdDoDifferently:
        'Integrate mobile camera barcode scanning for instant grocery logging, and precompute weekly telemetry summaries in PostgreSQL materialized views to optimize long-term query performance.',
    },
    technicalEvidence: [
      {
        kind: 'diagram',
        title: '1. System Architecture',
        mermaid: `flowchart LR
  Client["Ionic React + Zustand + Recharts"] -->|"HTTPS + Bearer JWT"| API["Express API + Rate Limiter + Passport"]
  API -->|"Prisma 7 (@prisma/adapter-pg)"| DB[("PostgreSQL")]
  API -->|"HTTPS GET + api_key"| USDA["USDA FoodData Central API"]`,
      },
      {
        kind: 'diagram',
        title: '2. Relational Database Schema (prisma/schema.prisma)',
        mermaid: `erDiagram
  users ||--o| user_info : "1:1 (Cascade)"
  users ||--o{ meals : "1:N (Cascade)"
  meals ||--o{ meal_items : "1:N (Cascade)"
  users {
    string id PK
    string email UK
  }
  user_info {
    string user_id PK
    int age
    float weight
    string fitness_goal
  }
  meals {
    string id PK
    string user_id FK
    enum meal_type
  }
  meal_items {
    string id PK
    string meal_id FK
    float calories
    float protein
  }`,
      },
      {
        kind: 'code',
        title: '3. Batch Meal Logging & Demo Guard (server/src/routes/meals.ts)',
        code: `mealRouter.post("/meal", passport.authenticate("jwt", { session: false }), async (req, res) => {
  if (req.user?.email === "demo@nutribloom.com") {
    return res.status(403).json({ error: "Demo user cannot be modified or deleted" });
  }
  const items = Array.isArray(req.body) ? req.body : [req.body];
  const createdMeals = [];
  for (const m of items) {
    const meal = await prisma.meal.create({
      data: {
        mealType: m.mealType.toUpperCase(),
        userId: req.user.id,
        date: new Date(m.date),
        items: { create: { foodName: m.foodName, portion: String(m.quantity), calories: parseFloat(m.calories), protein: parseFloat(m.protein), carbs: parseFloat(m.carbs), fat: parseFloat(m.fat) } }
      },
      include: { items: true }
    });
    createdMeals.push(meal);
  }
  return res.status(201).json(createdMeals);
});`,
      },
      {
        kind: 'code',
        title: '4. API Request / Response (GET /api/food-search)',
        code: `// GET /api/food-search?query=chicken%20breast&pageSize=1
{
  "totalHits": 12450,
  "foods": [{ "fdcId": 171077, "description": "Chicken, breast, roasted", "calories": 165, "protein": 31.02, "carbs": 0, "fat": 3.57 }]
}`,
      },
      {
        kind: 'test',
        title: '5. Verified Integration Test Output (Jest + Supertest)',
        command: '$ npm test  # NODE_OPTIONS=--experimental-vm-modules jest',
        output: `PASS test/meals.test.ts
PASS test/intake.test.ts
PASS test/meals-id.test.ts
PASS test/demo-user.test.ts

Test Suites: 4 passed, 4 total
Tests:       12 passed, 12 total`,
      },
    ],
  },
  {
    id: 'air-pollution',
    badge: 'Data Analysis',
    title: 'Air Pollution & Public Health Data Analysis',
    description:
      'A data analysis project comparing NYC air quality levels against hospital records to examine how pollution levels relate to asthma ER visits.',
    role: 'Sole Data Analyst & Visualization Engineer — combined municipal air-quality and hospital datasets using Python, Pandas, NumPy, SciPy, Seaborn, Matplotlib, and Plotly in JupyterLab.',
    tags: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Seaborn', 'Matplotlib', 'Plotly', 'JupyterLab'],
    githubUrl: 'https://github.com/Ramanpreet8/AirPollution',
    media: {
      src: 'assets/air-pollution-chart.png',
      alt: 'Scatter plot of PM2.5 vs. asthma ED rates across 42 NYC neighborhoods, 2009–2019',
      width: 1600,
      height: 662,
      caption:
        'Seaborn Analysis: Scatter plot of PM2.5 vs. asthma ED rates across 42 NYC neighborhoods (NYC Open Data)',
    },
    caseStudy: {
      problem:
        'Public discourse frequently assumes fine particulate matter (PM2.5) has a direct, one-to-one correlation with acute pediatric asthma hospitalizations across NYC. However, combining disparate open municipal records without validating temporal collection methods risks false statistical conclusions.',
      architectureHeading: 'Analytical Thinking & Validation',
      architecture:
        'Reconciled 19,827 air-quality and 48 health records in Python, caught and resolved a dataset double-counting error that doubled visit counts, and expanded from an underpowered 5-borough test to a 42-neighborhood sample (n = 168) to obtain statistically defensible findings.',
      hardBugAndTradeoffParagraphs: [
        'Bug: The asthma dataset reports both borough and neighborhood rows for the same visits, and my grouping summed both, doubling every count. I fixed the filter and added a check that borough totals match the citywide row.',
        'Analytical trap: A 5-borough correlation looked strong (r = 0.78) but wasn\'t significant (p = 0.12). Moving to 42 neighborhoods across matched time periods gave a weaker, more honest result (r = 0.28, p < 0.001). I also documented that "visits due to PM2.5" are Health Department estimates partly calculated from PM2.5 itself, so some correlation is built in.',
      ],
      result:
        'Uncovered a 3.8× higher pediatric asthma ER rate in the Bronx than Staten Island (212.5 vs. 55.3 per 100k), found a statistically significant correlation between PM2.5 and asthma visits (r = 0.28, p < 0.001) across 42 neighborhoods (n = 168), and fixed a grouping bug that inflated asthma counts ~2×.',
      whatIdDoDifferently:
        'Repeat the analysis with total observed asthma ED visits (not derived from PM2.5), and add Census income and housing data in a multivariable regression to separate pollution from socioeconomic factors.',
    },
    technicalEvidence: [],
  },
];
