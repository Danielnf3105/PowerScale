# PowerScale (demo)

Arvow-inspired UI for **AI SEO targeting** (ChatGPT / Claude / Grok / DeepSeek).

This repo ships a **modern landing page + demo dashboard** you can extend with your real crawlers, SERP collectors, model-query runs, and a backend.

## Run locally

```bash
cd web
npm install
npm run dev
```

Then open `http://localhost:3000`.

## What’s included

- **Landing page**: hero, features, workflow, pricing, FAQ (Arvow-ish dark/gradient style)
- **Dashboard** (`/app`):
  - `/app/projects`: tracked domains + project detail pages
  - `/app/models`: per-model targeting rules (UI + state)
  - `/app/briefs`: content brief generator (mock output; easy to replace)
  - `/app/monitoring`: monitoring + alerts UI (mock)

## Next steps (suggested)

- Add auth (NextAuth / Clerk)
- Add a DB (Postgres + Prisma) for projects/runs/results
- Add “AI run” workers:
  - crawl + extract content
  - generate AI queries per topic
  - query models and store citations/mentions
  - compute “AI share of voice” + alerts

