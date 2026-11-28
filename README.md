# NextLane

Full-stack product UI migrating from a static demo to **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

| Path | Purpose |
|------|---------|
| `src/app/` | Next.js App Router pages and API routes |
| `src/components/` | UI, layout, marketing, dashboard (filled in Steps 3–9) |
| `src/config/` | Site metadata and constants |
| `src/types/` | Shared TypeScript types |
| `backup/legacy-static-site/` | Original HTML/CSS/JS reference |
| `backend/` | Placeholder for a future API service |
| `docs/BEGINNER_GUIDE.md` | **Full beginner guide** (what, why, how — all 10 steps) |
| `docs/MIGRATION_ROADMAP.md` | Short 10-step checklist |

## Migration status

**Step 8 complete** — dashboard shell at `/dashboard/*` (sidebar, top bar, onboarding). Step 7 data: [`docs/DATA_LAYER.md`](docs/DATA_LAYER.md). Guide: [`docs/BEGINNER_GUIDE.md`](docs/BEGINNER_GUIDE.md).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript without emit