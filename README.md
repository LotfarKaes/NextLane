# NextLane

Know exactly where to find your first customers — channel match, launch packs, and a 30-day plan. Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL for production builds
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- **Landing** — `/`
- **Dashboard demo** — `/dashboard/setup` (simulated data, `localStorage` only)
- **Health API** — `/api/health`
- **Demo data API** — `/api/demo`

## Migration status

**All 10 steps complete.** The static legacy site lives in `backup/legacy-static-site/` for reference.

| Doc | Purpose |
|-----|---------|
| [`docs/BEGINNER_GUIDE.md`](docs/BEGINNER_GUIDE.md) | Full walkthrough (Steps 1–10) |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | Hosting checklist (Vercel, env vars) |
| [`docs/DATA_LAYER.md`](docs/DATA_LAYER.md) | `demo.json` and selectors |
| [`docs/MIGRATION_ROADMAP.md`](docs/MIGRATION_ROADMAP.md) | Step checklist |

## Project layout

| Path | Purpose |
|------|---------|
| `src/app/` | App Router pages, `sitemap.ts`, `robots.ts`, OG image |
| `src/components/` | Marketing, dashboard, layout |
| `src/data/demo.json` | Simulated product dataset |
| `backend/` | Placeholder for a future API (not wired) |

## Scripts

```bash
npm run dev         # development server
npm run build       # production build
npm run start       # serve production build
npm run lint        # ESLint
npm run typecheck   # TypeScript
```

CI (`.github/workflows/ci.yml`) runs `typecheck`, `lint`, and `build` on push/PR.

## Environment

| Variable | When | Purpose |
|----------|------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URL for SEO / sitemap / Open Graph |

See [`.env.example`](.env.example).