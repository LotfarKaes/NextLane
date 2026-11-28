# Design tokens (Step 2)

Tokens are copied from `backup/legacy-static-site/css/styles.css`. They power both **plain CSS** (`var(--bg)`) and **Tailwind** (`bg-bg`, `text-fg`, …).

## Files

| File | Role |
|------|------|
| `src/styles/tokens.css` | Light/dark CSS variables (`:root`, `[data-theme="dark"]`) |
| `src/styles/base.css` | Body typography, links, `.wrap`, `.eyebrow`, `.grad-text` |
| `src/app/globals.css` | Tailwind import + `@theme` mapping |

## Theme switching

- Default: `data-theme="light"` on `<html>` (set in `layout.tsx`).
- Dark: `data-theme="dark"` — same keys, new values in `tokens.css`.
- Step 3 will persist the choice in `localStorage` (`ll_theme` in the legacy app).

## CSS variable → Tailwind cheat sheet

| Legacy variable | Tailwind examples |
|-----------------|-------------------|
| `--bg` | `bg-bg` |
| `--bg-soft` | `bg-bg-soft` |
| `--card` | `bg-card`, `border-card` |
| `--text` | `text-fg` |
| `--text-2` | `text-fg-secondary` |
| `--muted` | `text-muted` |
| `--accent` | `bg-accent`, `text-accent` |
| `--accent-text` | `text-accent-text` |
| `--border` | `border-border` |
| `--radius` | `rounded-md` |
| `--radius-lg` | `rounded-lg` |
| `--shadow-md` | `shadow-md` |
| `--sidebar-w` | `w-sidebar` (layout in Step 8) |
| `--topbar-h` | `h-topbar` (layout in Step 8) |

## Gradients

Hero highlight text uses class **`grad-text`** (see `base.css`), matching legacy `.hero h1 .grad`.