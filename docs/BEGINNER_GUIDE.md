# NextLane — beginner’s guide (what, why, how)

This document explains the **NextLane** project in plain language: what we are building, what has already been done (**Step 1**), and what will happen in **Steps 2–10**.

You do **not** need to be an expert. Read one section at a time. After each step in the real project, you **commit and push to Git**, then come back and ask for the next step (for example: “Step 2”).

---

## Table of contents

1. [What is this project?](#what-is-this-project)
2. [Technologies (simple explanations)](#technologies-simple-explanations)
3. [How the old site and the new app relate](#how-the-old-site-and-the-new-app-relate)
4. [Step 1 — what we did, why, and how](#step-1--what-we-did-why-and-how)
5. [Project folders (where everything lives)](#project-folders-where-everything-lives)
6. [Commands you will use often](#commands-you-will-use-often)
7. [How to work step by step (Git habit)](#how-to-work-step-by-step-git-habit)
8. [Steps 2–10 — preview (what and how)](#steps-210--preview-what-and-how)
9. [Small glossary](#small-glossary)
10. [Where to get help](#where-to-get-help)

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
7. Put a **simple placeholder home page** that says migration Step 1 is done.  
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

### What you should see locally

After `npm install` and `npm run dev`:

- **http://localhost:3000** — placeholder home with “NextLane” and Step 1 notes.  
- **http://localhost:3000/api/health** — small JSON message (proof that API routes work).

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
│   ├── BEGINNER_GUIDE.md          ← this file
│   └── MIGRATION_ROADMAP.md       ← short step table
├── public/                        ← images, icons (served as-is)
├── src/
│   ├── app/                       ← pages & API (Next.js App Router)
│   │   ├── layout.tsx             ← wrapper for all pages
│   │   ├── page.tsx               ← home page /
│   │   ├── globals.css            ← global styles + Tailwind
│   │   └── api/health/route.ts    ← /api/health
│   ├── components/
│   │   ├── ui/                    ← buttons, cards (Steps 3–6)
│   │   ├── layout/                ← header, footer (Step 3–4)
│   │   ├── marketing/             ← landing sections (Steps 4–6)
│   │   └── dashboard/           ← app screens (Steps 8–9)
│   ├── config/
│   │   └── site.ts                ← name, description, URL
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

Example commit message:

```text
chore: step 1 — Next.js scaffold and legacy backup
```

Why this helps beginners: your Git history becomes a **tutorial** — each commit is one lesson.

---

## Steps 2–10 — preview (what and how)

Below is **what** each step will deliver and **how** we will approach it. Steps 2–10 are **not done yet** unless marked ✅.

### Step 1 ✅ — Foundation

| | |
|---|---|
| **What** | Backup + Next.js app + folders + health API + docs |
| **How** | Already completed (see [Step 1 section](#step-1--what-we-did-why-and-how)) |
| **You** | Commit, push, then ask for Step 2 |

---

### Step 2 — Design tokens (colors, fonts, spacing)

| | |
|---|---|
| **What** | Make the new app **look like** the old site at the CSS level: colors, radii, shadows, light/dark theme variables |
| **Why** | So we don’t rewrite styles twice; Tailwind uses the same “design language” as `backup/legacy-static-site/css/styles.css` |
| **How** | Read CSS variables from legacy `styles.css` → add them to `src/app/globals.css` with Tailwind v4 `@theme`; document token names in a short comment or `docs/` note |
| **You check** | Home page still simple, but classes like `bg-background` or `text-muted` match the old palette |

---

### Step 3 — App shell (layout everyone shares)

| | |
|---|---|
| **What** | Shared **header**, **footer**, dark/light **theme toggle**, consistent page wrapper |
| **Why** | Same nav on landing and later dashboard; one place to update the logo “NextLane” |
| **How** | Create components in `src/components/layout/`; use them in `layout.tsx` or a marketing layout; port behavior from legacy `home.js` (theme in `localStorage`) |
| **You check** | Header/footer visible; theme switch works; font still Inter |

---

### Step 4 — Landing page (top)

| | |
|---|---|
| **What** | Sticky **navigation**, **hero** section, **trust strip** (checkmarks / bullets) |
| **Why** | First impression; matches `index.html` top half |
| **How** | React components in `src/components/marketing/`; copy text from backup HTML; style with Tailwind tokens from Step 2 |
| **You check** | Compare side by side with `backup/legacy-static-site/index.html` |

---

### Step 5 — Landing page (middle)

| | |
|---|---|
| **What** | **Problem** cards, **How it works** steps, **9 modules** feature grid with links toward dashboard |
| **Why** | Core marketing story |
| **How** | One component per section; use Next.js `Link` to `/dashboard` routes (even if dashboard is empty at first) |
| **You check** | All sections scroll correctly on mobile |

---

### Step 6 — Landing page (bottom)

| | |
|---|---|
| **What** | **Mini demo** (channel finder), **pricing** toggle monthly/yearly, **FAQ** accordion, **final CTA** |
| **Why** | Finishes the landing; mini demo was in `home.js` |
| **How** | Client components where we need interactivity (`"use client"`); reuse demo data patterns from legacy JS |
| **You check** | Mini demo animates; FAQ opens/closes; pricing numbers toggle |

---

### Step 7 — Data layer (typed demo content)

| | |
|---|---|
| **What** | Move **`data.json`** into `src/data/` with **TypeScript types** (`src/types/`) |
| **Why** | Dashboard modules need the same demo data; types prevent typos |
| **How** | Import JSON or split by domain (examples, analysis, plan); export types like `Example`, `AnalysisResult`; no live API yet |
| **You check** | `npm run typecheck` passes; data imports work in a test component or page |

---

### Step 8 — Dashboard shell

| | |
|---|---|
| **What** | Route **`/dashboard`**, **sidebar**, **top bar**, **onboarding progress** strip |
| **Why** | Replaces `app.html` + sidebar HTML built in `app.js` |
| **How** | `src/app/dashboard/layout.tsx` + components in `src/components/dashboard/`; client-side routing for modules can be Step 9 |
| **You check** | Navigate to `/dashboard`; sidebar and shell match legacy layout roughly |

---

### Step 9 — Dashboard modules (core screens)

| | |
|---|---|
| **What** | Port main screens: setup, audit, channels, plan, scoreboard (and others as time allows) |
| **Why** | This is the product demo users explore after the landing |
| **How** | One screen component per module; read from typed data in Step 7; reuse UI primitives from `components/ui` |
| **You check** | Load an example project; switch modules; data renders like the old `app.js` |

---

### Step 10 — Polish and ship readiness

| | |
|---|---|
| **What** | SEO **metadata**, Open Graph, favicon, CSV export behavior, clean dead code, README for deploy |
| **Why** | Professional finish; ready for Vercel or similar hosting |
| **How** | `metadata` in layouts; verify `npm run build` + `lint`; document env vars; optional note on `backend/` integration |
| **You check** | Production build works; pages have correct titles; no broken links |

---

## Quick reference — all steps in one table

| Step | What you get | Main folders |
|------|----------------|--------------|
| 1 ✅ | Next.js scaffold, backup, health API | `src/app`, `backup/`, `backend/` |
| 2 | Colors & theme tokens | `src/app/globals.css` |
| 3 | Header, footer, theme | `src/components/layout/` |
| 4 | Hero + nav + strip | `src/components/marketing/` |
| 5 | Problem, how, features | `src/components/marketing/` |
| 6 | Demo, pricing, FAQ, CTA | `src/components/marketing/` |
| 7 | Typed `data.json` | `src/data/`, `src/types/` |
|  8 | Dashboard frame | `src/app/dashboard/` |
| 9 | Dashboard screens | `src/components/dashboard/` |
| 10 | SEO, polish, deploy notes | `src/app`, `README.md`, `docs/` |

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
4. **Next step in chat** — after you push, say e.g. **“Step 2”** and we continue in order  

Official docs (when you are curious, not required now):

- [Next.js Learn](https://nextjs.org/learn)
- [React docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

*Last updated: Step 1 complete — placeholder home and `/api/health` are live; landing and dashboard UI come in Steps 2–9.*