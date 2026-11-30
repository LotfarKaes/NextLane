import type { OutreachPlatform, OutreachProspect } from "@/types/dashboard-modules";

export function resolveOutreachPlatform(p: OutreachProspect): OutreachPlatform {
  if (p.platform) return p.platform;
  const hay = `${p.name} ${p.type ?? ""} ${p.handle ?? ""}`.toLowerCase();
  if (hay.includes("tiktok")) return "tiktok";
  if (hay.includes("instagram")) return "instagram";
  if (hay.includes("facebook")) return "facebook";
  if (hay.includes("linkedin")) return "linkedin";
  if (hay.includes("reddit") || hay.includes("r/")) return "reddit";
  if (hay.includes("youtube")) return "youtube";
  if (hay.includes("newsletter")) return "newsletter";
  if (hay.includes("podcast")) return "podcast";
  if (hay.includes("blog")) return "blog";
  if (hay.includes("twitter") || hay.includes(" @")) return "x";
  return "linkedin";
}

export function resolveOutreachRole(p: OutreachProspect): string {
  return p.role ?? p.type ?? "Partner";
}

export function outreachFitScore(p: OutreachProspect): number {
  return p.fit ?? 80;
}