# Portfolio AI Proxy (Cloudflare Worker)

This Worker keeps your API key off the client, enforces CORS + per-IP rate limiting (15 req/min), and restricts the assistant to your verified portfolio facts with tool/function calling.

## Setup & Deploy

```bash
cd worker
npm install
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Then set `VITE_AI_PROXY_URL` to your deployed Worker URL (e.g. in GitHub Actions repository variables) before building the frontend.
