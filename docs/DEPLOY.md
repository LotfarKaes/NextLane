# Deploying NextLane

This app is a **static-friendly Next.js frontend** with API routes (`/api/health`, `/api/demo`). No database or secret API keys are required for the demo.

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | **Yes in production** | Canonical base URL for `sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD (no trailing slash). |

Copy [`.env.example`](../.env.example) to `.env.local` for local overrides.

## Pre-deploy checklist

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` when building so metadata and sitemap use your real domain.

## Vercel (recommended)

1. Import the Git repository in [Vercel](https://vercel.com).
2. Framework preset: **Next.js** (default).
3. Add environment variable `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com`.
4. Deploy. Production builds run `next build` automatically.

Optional: GitHub Actions in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs the same checks on push/PR.

## Other hosts

Any Node host that runs `next start` after `next build` works (Railway, Render, Fly.io, etc.):

```bash
npm run build
npm run start
```

Serve on `PORT` provided by the platform (Next.js reads `PORT` automatically).

## What is *not* deployed yet

- `backend/` — placeholder for a future API service; not wired into this UI.
- Payment, auth, and live crawls — the dashboard remains **demo-only** (`localStorage` + `demo.json`).

## CSV export

Scoreboard **Export CSV** runs entirely in the browser (no server upload). Safe for static hosting.

## Legacy reference

The old static site remains in `backup/legacy-static-site/` for comparison only; it is not published by this app.