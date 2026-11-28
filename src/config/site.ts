/**
 * Single source of truth for public site / app branding.
 */
export const siteConfig = {
  name: "NextLane",
  description:
    "Know exactly where to find your first customers — channel match, launch packs, and a 30-day plan.",
  /** Used in metadata and JSON-LD later */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;