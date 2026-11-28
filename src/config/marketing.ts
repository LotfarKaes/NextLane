import { siteConfig } from "@/config/site";

export const heroContent = {
  eyebrow: "For founders who built the product but can't find buyers",
  titleLead: "Know exactly",
  titleGradient: "where to find",
  titleRest: "your first customers",
  sub: `${siteConfig.name} scans your positioning, matches your price to the right channels, and hands you a 30-day daily checklist with every draft pre-written. Nine growth modules. One afternoon to set up. Zero fluff.`,
  meta: ["No signup", "Works offline", "Demo data — nothing leaves your browser"],
} as const;

export const trustStripItems = [
  "9 growth modules",
  "30-day daily action plan",
  "Every draft pre-written",
  "Plan → Do → Measure → Adjust",
] as const;