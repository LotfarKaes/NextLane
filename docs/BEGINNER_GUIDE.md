# NextLane — beginner’s guide (what, why, how)

This document explains the **NextLane** project in plain language: what we are building, and what is **already done (all 10 steps)**.

Each finished step has its **own section** below (what / why / how). New steps are **added**; older steps are not removed from this guide.

You do **not** need to be an expert. Read one section at a time. After each step in the real project, you **commit and push to Git**, then come back and ask for the next step (for example: “Step 2”).

---

## Table of contents

1. [What is this project?](#what-is-this-project)
2. [Technologies (simple explanations)](#technologies-simple-explanations)
3. [How the old site and the new app relate](#how-the-old-site-and-the-new-app-relate)
4. [Step 1 — what we did, why, and how](#step-1--what-we-did-why-and-how)
5. [Step 2 — what we did, why, and how](#step-2--what-we-did-why-and-how)
6. [Step 3 — what we did, why, and how](#step-3--what-we-did-why-and-how)
7. [Step 4 — what we did, why, and how](#step-4--what-we-did-why-and-how)
8. [Step 5 — what we did, why, and how](#step-5--what-we-did-why-and-how)
9. [Step 6 — what we did, why, and how](#step-6--what-we-did-why-and-how)
10. [Step 7 — what we did, why, and how](#step-7--what-we-did-why-and-how)
11. [Step 8 — what we did, why, and how](#step-8--what-we-did-why-and-how)
12. [Step 9 — what we did, why, and how](#step-9--what-we-did-why-and-how)
13. [Step 10 — what we did, why, and how](#step-10--what-we-did-why-and-how)
14. [Project folders (where everything lives)](#project-folders-where-everything-lives)
15. [Commands you will use often](#commands-you-will-use-often)
16. [How to work step by step (Git habit)](#how-to-work-step-by-step-git-habit)
17. [Quick reference — all steps in one table](#quick-reference--all-steps-in-one-table)
18. [Small glossary](#small-glossary)
19. [Where to get help](#where-to-get-help)

---

## What is this project?

**NextLane** is a product that helps founders find customers: website audit, channel matching, launch packs, a 30-day plan, and a demo dashboard with nine “growth modules.”

We started with a **simple website**:

- HTML files (`index.html`, `app.html`)
- One CSS file (`styles.css`)
- JavaScript files (`home.js`, `app.js`, `data.js`)
- Demo data in `data.json`

That version is easy to open in a browser but harder to **grow** (routing, components, types, a real API later).

So we are **migrating** it to a **modern frontend**:

- **Next.js** — framework for pages, routing, and optional API routes  
- **React** — build the UI from reusable **components**  
- **TypeScript** — JavaScript with **types** (fewer bugs)  
- **Tailwind CSS** — style with utility classes instead of one giant CSS file  

The **backend** (separate server, database, AI, etc.) will come **later**. For now we only prepare a placeholder folder and a tiny health check so wiring is easy in the future.

---

## Technologies (simple explanations)

| Name | What it is | Why we use it |
|------|------------|----------------|
| **HTML** | Structure of a page (headings, buttons, sections) | Still used inside React components |
| **CSS** | Colors, spacing, fonts | Tailwind replaces most of our old `styles.css` |
| **JavaScript** | Logic in the browser | Still used; TypeScript is “JS + safety” |
| **React** | UI as small pieces (components) | One hero, one card — reuse everywhere |
| **Next.js** | React + routing + build + optional API | `/` = home, `/dashboard` = app later |
| **TypeScript** | Types on data and props | Catches mistakes before you run the app |
| **Tailwind CSS** | Classes like `px-4`, `text-lg` | Fast, consistent styling |
| **Node / npm** | Runs tools and installs packages | `npm run dev` starts your site locally |

You **do not** need to master all of this before Step 2. You only need to know **where files live** and **which command starts the app**.

---

## How the old site and the new app relate

```
backup/legacy-static-site/     ← OLD (unchanged reference)
        │
        │  copy ideas, copy, colors, behavior
        ▼
src/                           ← NEW (Next.js app we build step by step)
```

- The **old site** is safe in `backup/legacy-static-site/`. We can open it anytime to compare design and text.  
- The **new app** lives in `src/` and runs with `npm run dev` at **http://localhost:3000**.  
- We migrate **in small steps** so each Git commit is easy to understand and revert if needed.

---

## Step 1 — what we did, why, and how

**Status: ✅ Step 1 is complete.**

### What we did

1. Moved the original static site into **`backup/legacy-static-site/`**.  
2. Created a **Next.js** project in the **same root folder** (your repo).  
3. Set up a **clear folder structure** for components, config, types, hooks, and lib.  
4. Added a **`backend/`** folder as a **placeholder** (no real server yet).  
5. Added **`GET /api/health`** — a tiny JSON response to prove the app can host API routes later.  
6. Wrote **`src/config/site.ts`** — one place for the name “NextLane” and description.  
7. Put a **simple placeholder home page** that said migration Step 1 was done (the home page was **improved in Step 2**, but everything else from this list is still in the repo).  
8. Checked that **`npm run build`** and **`npm run typecheck`** succeed.

### Why we did it

| Action | Why |
|--------|-----|
| Backup | So we never lose the working demo while rewriting |
| Next.js + TS + Tailwind | Professional stack; easier dashboard and SEO later |
| Folder structure | Beginners and teammates know where to add code |
| `backend/` placeholder | Future API won’t be bolted on randomly |
| `/api/health` | Practice pattern for “frontend talks to backend” later |
| `site.ts` | Change brand name once, not in 20 files |
| One step at a time | You can learn and commit without overwhelm |

### How we did it (technical summary)

1. **Backup** — moved `index.html`, `app.html`, `data.json`, `css/`, `js/`, and old `README` into `backup/legacy-static-site/`.  
2. **Scaffold** — ran `create-next-app` with TypeScript, Tailwind, ESLint, App Router, and `src/` directory (package name `nextlane` because npm dislikes capital letters in folder names).  
3. **Layout** — `src/app/layout.tsx` wraps every page; loads **Inter** font and site metadata from `siteConfig`.  
4. **Page** — `src/app/page.tsx` is the home route `/`.  
5. **API route** — `src/app/api/health/route.ts` returns JSON like `{ ok: true, service: "nextlane-web", ... }`.  
6. **Docs** — `docs/MIGRATION_ROADMAP.md` lists all 10 steps; this file explains them for beginners.

### What you should have seen after Step 1 only

After `npm install` and `npm run dev` (at the end of Step 1, before Step 2):

- **http://localhost:3000** — gray/simple placeholder with “NextLane” and Step 1 bullet list.  
- **http://localhost:3000/api/health** — small JSON message (proof that API routes work).  

**Still true today:** backup, folders, `site.ts`, `/api/health`, and `backend/` were **not removed** in Step 2.

---

## Step 2 — what we did, why, and how

**Status: ✅ Step 2 is complete.**

Step 2 **added** design styling on top of Step 1. It did **not** delete the backup, health API, or folder layout from Step 1.

### What we did

1. Created **`src/styles/tokens.css`** — copied color, shadow, radius, and layout variables from `backup/legacy-static-site/css/styles.css` (light + dark).  
2. Created **`src/styles/base.css`** — body text, links, focus ring, and helpers `.wrap`, `.eyebrow`, `.grad-text`.  
3. Updated **`src/app/globals.css`** — imports tokens + base, maps variables into **Tailwind v4** `@theme` (e.g. `bg-bg`, `text-fg`, `bg-accent`).  
4. Set **`data-theme="light"`** on `<html>` in `layout.tsx` so dark tokens match the old site (`[data-theme="dark"]`).  
5. Updated **`src/app/page.tsx`** — token swatch demo + short copy using the new colors (replaces only the Step 1 placeholder text, not the whole app).  
6. Added **`src/components/dev/ThemePreviewToggle.tsx`** — temporary light/dark button (saved theme in **Step 3**).  
7. Wrote **`docs/DESIGN_TOKENS.md`** — cheat sheet: CSS variable → Tailwind class.  
8. Re-ran **`npm run build`** and **`npm run typecheck`** — both pass.

### Why we did it

| Action | Why |
|--------|-----|
| `tokens.css` | One source of truth for colors; same names as legacy CSS |
| `@theme` in Tailwind | Use `bg-card` instead of copying long hex codes in every component |
| `data-theme` on `<html>` | Same dark-mode pattern as the old `home.js` / `styles.css` |
| Swatch home page | Quick visual check that light/dark tokens work before building the real landing |
| `DESIGN_TOKENS.md` | Beginners know which class to use when porting HTML |
| Keep Step 1 files | Migration is additive; backup and API stay for reference and future work |

### How we did it (technical summary)

1. Opened legacy `styles.css` → copied `:root` and `[data-theme="dark"]` blocks into `tokens.css`.  
2. Wired **`globals.css`**: `@import "tailwindcss"` → `tokens.css` → `base.css` → `@theme inline { --color-bg: var(--bg); ... }`.  
3. Mapped semantic names: `--text` → Tailwind `text-fg`, `--text-2` → `text-fg-secondary` (clearer than `text-text`).  
4. Styled `<body>` with `bg-bg text-fg` in `layout.tsx` so every page uses the token background.  

### What you should see locally (after Step 1 + Step 2)

After `npm install` and `npm run dev`:

- **http://localhost:3000** — soft gray **background**, colored **swatch cards**, gradient headline, input with **accent focus ring**, **Toggle light / dark** button.  
- **http://localhost:3000/api/health** — **unchanged** from Step 1.  
- **`backup/legacy-static-site/`** — **unchanged** from Step 1.  

Suggested commit:

```text
feat: step 2 — design tokens and Tailwind theme
```

---

## Step 3 — what we did, why, and how

**Status: ✅ Step 3 is complete.**

Step 3 **added** the shared marketing shell. Steps **1–2** (backup, API, tokens) are still in the repo.

### What we did

1. **`ThemeProvider`** + **`useTheme`** — toggles `data-theme` on `<html>` and saves **`ll_theme`** in `localStorage` (same as legacy `home.js`).  
2. **`themeInitScript`** in root **`layout.tsx`** — runs before paint to avoid a light flash when dark mode was saved.  
3. **`SiteHeader`** — logo, nav links, theme button, mobile menu, sticky blur on scroll.  
4. **`SiteFooter`** — logo, footer links, copyright line.  
5. **`BrandLogo`**, **`ThemeToggle`**, **`src/config/navigation.ts`** — reusable pieces.  
6. **Route group `(marketing)`** — `src/app/(marketing)/layout.tsx` wraps home with header + footer only on marketing pages.  
7. **Home moved** to `src/app/(marketing)/page.tsx` (still URL `/`).  
8. **`/dashboard` placeholder** — no marketing header (prep for Step 8).  
9. **Removed** temporary `ThemePreviewToggle` (replaced by header theme button).  
10. **`.btn` / `.btn-primary` / `.btn-ghost`** in `base.css` for nav CTA styling.

### Why we did it

| Action | Why |
|--------|-----|
| Marketing layout group | Dashboard should not show landing nav later |
| Same `ll_theme` key | User theme survives from old site during migration |
| Inline theme script | Better UX: no white flash on reload |
| Sticky header | Matches legacy landing behavior |
| Placeholder `/dashboard` | “Open Dashboard” works before Step 8 |

### How we did it (technical summary)

1. Root **`layout.tsx`**: `Script` + `ThemeProvider` wrap all routes.  
2. **`(marketing)/layout.tsx`**: renders `SiteHeader` → `{children}` → `SiteFooter`.  
3. **`SiteHeader`**: client component with `scroll` listener + mobile menu state.  
4. Nav hashes (`/#how`, …) ready for sections in Steps 4–6.

### What you should see locally (after Steps 1–3)

- **http://localhost:3000** — header, footer, theme toggle in nav, token swatch content.  
- Toggle theme → refresh → **theme should persist**.  
- **http://localhost:3000/dashboard** — simple placeholder **without** marketing header.  
- **http://localhost:3000/api/health** — still works (Step 1).

Suggested commit:

```text
feat: step 3 — marketing shell, header, footer, saved theme
```

---

## Step 4 — what we did, why, and how

**Status: ✅ Step 4 is complete.**

Step 4 **replaced** the temporary home demo with the **real landing top** from legacy `index.html`. Steps **1–3** are unchanged.

### What we did

1. **`HeroSection`** — eyebrow, headline with gradient, subcopy, CTAs, trust bullets.  
2. **`DashboardPreview`** — CSS-only animated mock dashboard (right side of hero).  
3. **`TrustStrip`** — four checkmark highlights below the hero.  
4. **`src/styles/marketing-hero.css`** — hero, preview, strip styles + responsive rules from legacy CSS.  
5. **`src/config/marketing.ts`** — hero and strip text in one place.  
6. **`CheckIcon`** — shared SVG for meta + strip.  
7. **Home page** — now only hero + strip (no token swatches).

### Why we did it

| Action | Why |
|--------|-----|
| Separate components | Steps 5–6 add more sections without one huge file |
| `marketing.ts` copy | Same words as legacy; easy to edit later |
| CSS file for preview | Complex animations stay maintainable |
| Links to `/dashboard` and `/#features` | Matches legacy CTAs (`features` lands in Step 5) |

### What you should see locally

- **http://localhost:3000** — full hero + strip like the old site top; sticky header from Step 3.  
- Resize mobile — preview sidebar hides; hero stacks in one column.  
- **Steps 1–3** features (theme, footer, API) still work.

Suggested commit:

```text
feat: step 4 — landing hero and trust strip
```

---

## Step 5 — what we did, why, and how

**Status: ✅ Step 5 is complete.**

Adds the **middle** of the landing page. Steps **1–4** (hero, strip, header, tokens) stay as they were.

### What we did

1. **`ProblemSection`** — 3 cards (`#problem`).  
2. **`HowItWorksSection`** — 4 numbered steps (`#how`).  
3. **`FeaturesSection`** — 9 module cards (`#features`) linking to `/dashboard#audit`, etc.  
4. **`SectionHead`** — shared eyebrow + title + description block.  
5. **`MarketingIcons`** — SVGs for problem + module icons.  
6. **`src/styles/marketing-sections.css`** — grid, cards, feat-card hover (from legacy CSS).  
7. **Extended `src/config/marketing.ts`** — all copy for these sections.

### Why we did it

| Action | Why |
|--------|-----|
| Data in `marketing.ts` | One file to edit marketing text |
| Hash links to dashboard | Matches legacy `app.html#/audit` until Step 9 routes exist |
| Section `id`s | Header nav `/#how`, `/#features` scroll correctly |
| `scroll-margin-top` | Anchors clear the sticky header |

### What you should see locally

- Scroll **How it works** / **9 modules** in the nav — page jumps to the right section.  
- Click a module card → `/dashboard#audit` (placeholder page until Step 8–9).  
- **Steps 1–4** (hero, theme, footer) unchanged above these sections.

Suggested commit:

```text
feat: step 5 — problem, how-it-works, and features grid
```

---

## Step 6 — what we did, why, and how

**Status: ✅ Step 6 is complete.**

Finishes the **landing page** (bottom sections). Steps **1–5** stay on the page above these blocks.

### What we did

1. **`MiniDemoSection`** (`#demo`) — channel match form + animated status (client component).  
2. **`src/lib/miniDemo.ts`** — same hash / channel-pool logic as legacy `home.js`.  
3. **`PricingSection`** (`#pricing`) — monthly/yearly toggle + 3 plans (client).  
4. **`FaqSection`** (`#faq`) — `<details>` accordion.  
5. **`FinalCtaSection`** — gradient CTA block.  
6. **`marketing-bottom.css`** — styles for demo, pricing, FAQ, CTA.  
7. **Extended `marketing.ts`** — pricing, FAQ, demo, CTA copy.

### What you should see locally

- **Try it** in nav → scroll to mini demo; submit shows 2 channels after ~1.2s.  
- Pricing toggle switches $29↔$23 etc.  
- FAQ items expand/collapse.  
- Full landing from hero through CTA (compare to `backup/.../index.html`).

Suggested commit:

```text
feat: step 6 — mini demo, pricing, FAQ, and final CTA
```

---

## Step 7 — what we did, why, and how

**Status: ✅ Step 7 is complete.**

Adds a **typed demo dataset** for the dashboard (Steps 8–9) and wires landing **pricing + FAQ** to JSON.

### What we did

1. **`src/data/demo.json`** — copy of legacy `data.json` (~3k lines).  
2. **`src/types/demo.ts`** — `DemoData`, `ExampleId`, analysis/channels types, etc.  
3. **`getDemoData()`** in `src/data/loadDemoData.ts` — single loader (replaces `NEXTLANE_DATA`).  
4. **`src/data/selectors.ts`** — `demoDataToPricingPlans()`, `demoFaqItems()`.  
5. **Pricing + FAQ components** read plans/questions from demo data (not duplicated in `marketing.ts`).  
6. **`GET /api/demo`** — metadata summary for smoke tests.  
7. **`docs/DATA_LAYER.md`** — how to import data in code.

### What you should see locally

- Landing pricing/FAQ unchanged visually; text comes from `demo.json`.  
- **http://localhost:3000/api/demo** → `{ version, exampleIds, … }`.  
- `npm run typecheck` passes with JSON import.

Suggested commit:

```text
feat: step 7 — typed demo data layer and selectors
```

---

## Step 8 — what we did, why, and how

**Status: ✅ Step 8 is complete.**

Adds the **dashboard app shell** (no marketing header/footer), matching legacy `app.html` + the sidebar/topbar/onboarding code in `app.js`.

### What we did

1. **`src/app/dashboard/layout.tsx`** — dashboard-only layout; imports `dashboard-shell.css`; wraps children in `DashboardProvider` + `DashboardShell`.
2. **`src/styles/dashboard-shell.css`** — sidebar, top bar, onboarding strip, and screen area (ported from legacy `styles.css`).
3. **`src/config/dashboard.ts`** — nav groups, screen titles, onboarding steps, route guard `isDashboardRoute()`.
4. **`src/types/dashboard.ts`** — `DashboardRoute` and `DashboardState` (same shape as legacy `DEFAULT_STATE` / `ll_state_v2`).
5. **`src/hooks/useDashboardState.ts`** — loads and saves `ll_state_v2` in `localStorage`.
6. **Components** in `src/components/dashboard/`:
   - `DashboardSidebar`, `DashboardTopbar`, `OnboardingBar`, `DashboardNavIcon`
   - `DashboardModulePlaceholder` — “Step 9 coming” content per module
7. **Routes**
   - `/dashboard` → redirects to `/dashboard/setup` (or `/dashboard/{hash}` if someone uses old `#/audit` links)
   - `/dashboard/[module]` — one URL per module (12 static paths at build time)
8. **`FeaturesSection`** — module cards now link to `/dashboard/audit` instead of `/dashboard#audit`.

### Why we did it

| Action | Why |
|--------|-----|
| Separate layout from `(marketing)` | Dashboard should feel like the old `app.html`, not the landing page |
| Real paths `/dashboard/audit` | Next.js App Router replaces hash routing `#/audit` |
| Same `ll_state_v2` key | Existing demo state from the legacy site can carry over in the same browser |
| Placeholder screens | Shell and navigation first; Step 9 fills in setup, audit, plan, etc. |

### What you should see locally

- **http://localhost:3000/dashboard/setup** — sidebar groups, demo badge top bar, onboarding pills, theme toggle.
- Click **Website Audit** in the sidebar → `/dashboard/audit` with a placeholder headline (not empty).
- **/** still has marketing header/footer; dashboard does **not**.
- Mobile width — burger opens the sidebar drawer.
- `npm run build` — 12 dashboard module routes pre-render.

Suggested commit:

```text
feat: step 8 — dashboard shell layout and module routes
```

---

## Step 9 — what we did, why, and how

**Status: ✅ Step 9 is complete.**

Ports **all 12 dashboard screens** from legacy `app.js` into React components, wired to `demo.json` and the same `ll_state_v2` localStorage behavior.

### What we did

1. **`src/styles/dashboard-screens.css`** — forms, cards, audit/channel/plan/scoreboard UI (from legacy `styles.css`).
2. **`src/types/dashboard-modules.ts`** + **`src/data/dashboardMod.ts`** — typed module payloads and `modAnalysis()`, `modPlan()`, etc.
3. **Shared UI** under `src/components/dashboard/ui/` — `ScreenHead`, `NoteBanner`, `CopyButton`, `FitRing`, `AnalyzingOverlay`, `Modal`.
4. **One screen per module** in `src/components/dashboard/screens/`:
   - **Setup** — example chips, form validation, fake “AI analyzing” overlay → audit
   - **Audit, channels, buyers, pack, SEO, outreach, marketplaces, loops** — read-only/copy UI from demo data
   - **Plan** — check off tasks (saved per example)
   - **Scoreboard** — KPIs, coach text, charts, weekly log, CSV export
   - **Settings** — theme, reset demo modal
5. **`DashboardModuleView`** — routes each `/dashboard/[module]` to the right screen; **setup gate** (redirect + toast if you skip setup).
6. **Extended `DashboardProvider`** — `setStatePersisted`, `toast`, `resetDemo`, `setExample`.
7. **Interactive state** — buyer statuses, reply edits, directory checklists, plan tasks, scoreboard rows (same keys as legacy).

### Why we did it

| Action | Why |
|--------|-----|
| Client components for interactivity | Clicks, forms, and `localStorage` only run in the browser |
| `dashboardMod.ts` accessors | One place to load per-example JSON slices |
| Keep legacy CSS class names | Visual parity with `backup/legacy-static-site/app.html` |
| Setup gate | Matches “describe your product first” flow in old `app.js` |

### What you should see locally

1. **`/dashboard/setup`** — pick Fokus / Glow / Pixel, fill form, **Analyze my product** → overlay → **audit**.
2. **`/dashboard/audit`** — headlines, ICP cards, competitors, copy buttons.
3. **`/dashboard/plan`** — check tasks; progress bar updates; state survives refresh.
4. **`/dashboard/scoreboard`** — charts, coach panel, add row, **Export CSV**.
5. **`/dashboard/settings`** — reset demo clears `ll_state_v2`.
6. Try opening **`/dashboard/audit`** before setup — you should be sent back to setup with a toast.

Suggested commit:

```text
feat: step 9 — port dashboard module screens from legacy app
```

---

## Step 10 — what we did, why, and how

**Status: ✅ Step 10 is complete. Migration finished.**

Ship-ready polish: SEO, deploy notes, and CI.

### What we did

1. **SEO & sharing** — `metadataBase`, Open Graph, Twitter cards; home JSON-LD (`MarketingJsonLd`); dynamic **`opengraph-image.tsx`**; `robots.ts`, `sitemap.ts`, `manifest.ts`; dashboard **`noindex`**.
2. **`NEXT_PUBLIC_SITE_URL`** — [`.env.example`](../.env.example) and [`DEPLOY.md`](./DEPLOY.md).
3. **CI** — [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) (`typecheck`, `lint`, `build`).
4. **Lint** — ignore `backup/` in ESLint; hydration-friendly `useSyncExternalStore` for footer year and dashboard state.
5. **`site.ts`** — long meta description aligned with legacy landing.

### What you should see locally

- **`/robots.txt`**, **`/sitemap.xml`**, view-source on `/` for JSON-LD.
- `npm run lint` — no errors (after `backup/` ignored).
- Deploy with `NEXT_PUBLIC_SITE_URL` set — OG URLs use your domain.

Suggested commit:

```text
chore: step 10 — SEO, deploy docs, and CI polish
```

---

## Project folders (where everything lives)

```
NextLane/                          ← project root (your Git repo)
├── backup/
│   ├── README.md
│   └── legacy-static-site/        ← OLD website (reference only)
├── backend/
│   ├── README.md                  ← future API (empty for now)
│   └── package.json
├── docs/
│   ├── BEGINNER_GUIDE.md          ← this file (Steps 1–10)
│   ├── DATA_LAYER.md              ← Step 7 data guide
│   ├── DEPLOY.md                  ← Step 10 deploy guide
│   ├── DESIGN_TOKENS.md           ← Step 2 token cheat sheet
│   └── MIGRATION_ROADMAP.md       ← short step table
├── public/                        ← images, icons (served as-is)
├── src/
│   ├── app/                       ← pages & API (Next.js App Router)
│   │   ├── layout.tsx             ← root: fonts, ThemeProvider, theme script
│   │   ├── (marketing)/           ← Step 3: landing shell
│   │   │   ├── layout.tsx         ← SiteHeader + SiteFooter
│   │   │   └── page.tsx           ← home /
│   │   ├── dashboard/
│   │   │   ├── layout.tsx         ← Step 8: shell (sidebar, topbar, onboard)
│   │   │   ├── page.tsx           ← redirects to /dashboard/setup
│   │   │   └── [module]/page.tsx  ← Step 9: DashboardModuleView
│   │   ├── globals.css            ← Tailwind + @theme (Step 2)
│   │   └── api/health/route.ts    ← /api/health (Step 1)
│   ├── styles/                    ← Step 2: tokens.css, base.css
│   ├── components/
│   │   ├── providers/             ← Step 3: ThemeProvider
│   │   ├── layout/                ← Step 3: header, footer, logo, theme
│   │   ├── dashboard/             ← Step 8 shell + Step 9 screens/ui
│   │   ├── icons/                 ← Step 3: rocket icon
│   │   ├── ui/                    ← buttons, cards (Steps 4–6)
│   │   ├── hooks/                 ← Step 8: useDashboardState
│   │   ├── lib/                   ← Step 8: onboarding helpers
│   │   ├── marketing/             ← Step 4+: HeroSection, TrustStrip, …
│   │   └── dashboard/           ← app screens (Steps 8–9)
│   ├── config/
│   │   ├── site.ts                ← name, description, URL
│   │   ├── marketing.ts           ← Step 4: landing copy
│   │   ├── theme.ts               ← Step 3: ll_theme, init script
│   │   └── navigation.ts          ← Step 3: nav link list
│   ├── styles/marketing-hero.css  ← Step 4: hero + strip CSS
│   ├── styles/marketing-sections.css ← Step 5: problem, how, features
│   ├── styles/marketing-bottom.css  ← Step 6: demo, pricing, FAQ, CTA
│   ├── lib/miniDemo.ts              ← Step 6: channel match logic
│   ├── data/                        ← Step 7: demo.json + loaders
│   ├── types/demo.ts                ← Step 7: DemoData types
│   ├── hooks/                     ← custom React hooks (later)
│   ├── lib/                       ← helpers (later)
│   └── types/                     ← TypeScript types (Step 7+)
├── .env.example                   ← example env vars (optional)
├── package.json                   ← dependencies & scripts
└── README.md                      ← quick start
```

**Rule of thumb for beginners:**

- **New page?** → usually under `src/app/...`  
- **Reusable UI block?** → `src/components/...`  
- **Site name / constants?** → `src/config/site.ts`  
- **Copy from old design?** → look in `backup/legacy-static-site/` first  

---

## Commands you will use often

Run these in a terminal **from the project root** (the folder that contains `package.json`).

| Command | What it does |
|---------|----------------|
| `npm install` | Download dependencies (first time, or after pull) |
| `npm run dev` | Start development server → open http://localhost:3000 |
| `npm run build` | Build like production (catches many errors) |
| `npm run start` | Run production build locally (after `build`) |
| `npm run lint` | Check code style / common mistakes |
| `npm run typecheck` | Check TypeScript types without building |

**Tip:** If something breaks after a step, run `npm run build` and read the error message — it often points to the exact file.

---

## How to work step by step (Git habit)

We follow the same rhythm for Steps 1–10:

1. **You (or the assistant) finish one step** in the codebase.  
2. **You run** `npm run dev` and click around (or open `/api/health` when relevant).  
3. **You commit and push** to Git (one step ≈ one commit is ideal).  
4. **You come back** and say **“Step 3”** (or whatever is next).  
5. Repeat until Step 10.

Example commit messages:

```text
chore: step 1 — Next.js scaffold and legacy backup
feat: step 2 — design tokens and Tailwind theme
feat: step 3 — marketing shell, header, footer, saved theme
feat: step 4 — landing hero and trust strip
feat: step 5 — problem, how-it-works, and features grid
feat: step 6 — mini demo, pricing, FAQ, and final CTA
feat: step 7 — typed demo data layer and selectors
```

Why this helps beginners: your Git history becomes a **tutorial** — each commit is one lesson.

**Completed steps in detail:** [Step 1](#step-1--what-we-did-why-and-how) · [Step 2](#step-2--what-we-did-why-and-how) · [Step 3](#step-3--what-we-did-why-and-how) · [Step 4](#step-4--what-we-did-why-and-how) · [Step 5](#step-5--what-we-did-why-and-how) · [Step 6](#step-6--what-we-did-why-and-how) · [Step 7](#step-7--what-we-did-why-and-how)

---

## Quick reference — all steps in one table

| Step | What you get | Main folders |
|------|----------------|--------------|
| 1 ✅ | Next.js scaffold, backup, health API | `src/app`, `backup/`, `backend/` |
| 2 ✅ | Colors & theme tokens | `src/styles/tokens.css`, `globals.css` |
| 3 ✅ | Header, footer, saved theme | `src/components/layout/`, `(marketing)/` |
| 4 ✅ | Hero + preview + strip | `src/components/marketing/`, `marketing-hero.css` |
| 5 ✅ | Problem, how, features | `marketing-sections.css`, `marketing.ts` |
| 6 ✅ | Demo, pricing, FAQ, CTA | `marketing-bottom.css`, `miniDemo.ts` |
| 7 ✅ | Typed `data.json` | `src/data/`, `types/demo.ts` |
| 8 ✅ | Dashboard frame | `src/app/dashboard/`, `dashboard-shell.css` |
| 9 ✅ | Dashboard screens | `screens/`, `dashboard-screens.css`, `dashboardMod.ts` |
| 10 ✅ | SEO, polish, deploy | `DEPLOY.md`, `sitemap.ts`, CI workflow |

For a compact version of this table, see also [MIGRATION_ROADMAP.md](./MIGRATION_ROADMAP.md).

---

## Small glossary

| Word | Meaning |
|------|---------|
| **Component** | A reusable piece of UI (e.g. `SiteHeader`) |
| **Route** | A URL path (`/` home, `/dashboard` app) |
| **App Router** | Next.js way to define routes using folders under `src/app` |
| **Client component** | React code that runs in the browser (clicks, state) — file starts with `"use client"` |
| **Server component** | Default in Next.js — renders on server, good for static content |
| **API route** | Backend-like endpoint inside Next.js (`/api/health`) |
| **Token** | A named design value (e.g. `--accent`) used in CSS/Tailwind |
| **Scaffold** | Starter project structure generated by a tool |

---

## Where to get help

1. **This guide** — `docs/BEGINNER_GUIDE.md`  
2. **Short roadmap** — `docs/MIGRATION_ROADMAP.md`  
3. **Old working UI** — open files in `backup/legacy-static-site/`  
4. **Deploy** — see [`docs/DEPLOY.md`](./DEPLOY.md) when you are ready to host  

Official docs (when you are curious, not required now):

- [Next.js Learn](https://nextjs.org/learn)
- [React docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

*Last updated: Steps **1–10** complete. Deploy: [`DEPLOY.md`](./DEPLOY.md).*