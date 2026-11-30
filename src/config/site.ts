/**
 * Single source of truth for public site / app branding.
 */
export const siteConfig = {
  name: "NextLane",
  tagline: "Know exactly where to find your first customers",
  /** Shorter blurb for nested pages and API copy */
  description:
    "Channel match, launch packs, and a 30-day plan — nine growth modules, zero backend in this demo.",
  /** Matches legacy landing `<meta name="description">` */
  longDescription:
    "NextLane scans your positioning, matches your price to the right channels, and hands you a 30-day daily checklist with every draft pre-written. 9 growth modules, zero setup.",
  keywords: [
    "customer acquisition",
    "channel fit",
    "startup marketing",
    "go-to-market",
    "product launch",
    "SEO",
    "founder tools",
  ],
  locale: "en_US",
  /** Set `NEXT_PUBLIC_SITE_URL` in production (see `.env.example`). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;