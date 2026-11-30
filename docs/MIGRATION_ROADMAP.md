# NextLane migration roadmap (10 steps)

Incremental migration from the static HTML/CSS/JS site (`backup/legacy-static-site/`) to **Next.js · React · TypeScript · Tailwind CSS**.

Work one step at a time: finish the step, commit, push, then ask for the next step.

> **New to this repo?** Read the full tutorial: [BEGINNER_GUIDE.md](./BEGINNER_GUIDE.md) (what / why / how for Step 1 and every step after).

| Step | Focus | Outcome |
|------|--------|---------|
| **1** ✅ | Foundation | Legacy backup, Next.js app, folder structure, backend placeholder, health API |
| **2** ✅ | Design tokens | `src/styles/tokens.css`, `@theme` in `globals.css`, `docs/DESIGN_TOKENS.md` |
| **3** ✅ | App shell | `(marketing)` layout, header/footer, `ThemeProvider`, `ll_theme`, `/dashboard` stub |
| **4** ✅ | Landing — top | Hero, CSS dashboard preview, trust strip |
| **5** ✅ | Landing — middle | Problem, how-it-works, 9-module features grid |
| **6** ✅ | Landing — bottom | Mini demo, pricing toggle, FAQ, final CTA |
| **7** ✅ | Data layer | `src/data/demo.json`, `types/demo.ts`, `getDemoData()`, `/api/demo` |
| **8** ✅ | Dashboard shell | `/dashboard` layout, sidebar, top bar, onboarding, `/dashboard/[module]` placeholders |
| **9** ✅ | Dashboard modules | All 12 screens ported from `app.js` with interactive state |
| **10** ✅ | Polish & ship | SEO (`sitemap`, OG image), `DEPLOY.md`, GitHub Actions CI, lint hygiene |

## Commands

```bash
npm run dev      # local dev (http://localhost:3000)
npm run build    # production build
npm run lint     # ESLint
npm run typecheck
```

## Legacy reference

Open `backup/legacy-static-site/index.html` in a browser or serve that folder statically while comparing UI parity.