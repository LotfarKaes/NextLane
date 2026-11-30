import type { FaqItem } from "@/types/demo";

export interface BuyerPost {
  id: string;
  platform: string;
  where: string;
  author: string;
  intent: string;
  text: string;
  signal: string;
  reply: string;
}

export interface BuyersData {
  posts: BuyerPost[];
}

export interface LaunchDirectory {
  name: string;
  url: string;
  fit: string;
  why: string;
  checklist: string[];
}

export interface LaunchPackData {
  taglines: string[];
  shortDescription: string;
  featureBullets: string[];
  directories: LaunchDirectory[];
}

export interface SeoComparisonPage {
  title: string;
  keyword: string;
  meta: string;
  outline: string[];
  intro: string;
}

export interface SeoAltPage {
  title: string;
  keyword: string;
  meta: string;
  outline: string[];
}

export interface SeoModuleData {
  comparisons: SeoComparisonPage[];
  alternatives: SeoAltPage[];
  faq: FaqItem[];
  geoTips: string[];
}

export type OutreachPlatform =
  | "instagram"
  | "tiktok"
  | "facebook"
  | "linkedin"
  | "reddit"
  | "youtube"
  | "newsletter"
  | "podcast"
  | "blog"
  | "x";

export interface OutreachProspect {
  name: string;
  /** @deprecated use role — kept for older demo rows */
  type?: string;
  role?: string;
  platform?: OutreachPlatform;
  handle?: string;
  fit?: number;
  audience: string;
  why: string;
  start: string;
}

export interface OutreachSequenceStep {
  day: string;
  subject?: string;
  body: string;
}

export interface OutreachSequence {
  name: string;
  steps: OutreachSequenceStep[];
}

export interface OutreachData {
  prospects: OutreachProspect[];
  emailSeq: OutreachSequence;
  dmSeq: OutreachSequence;
}

export interface MarketplaceIntegration {
  name: string;
  fit: string;
  category: string;
  listing: { title: string; short: string };
  guide: string[];
  note: string;
}

export interface MarketplacesData {
  integrations: MarketplaceIntegration[];
}

export interface GrowthLoopItem {
  name: string;
  effort: string;
  impact: string;
  how: string;
}

export interface GrowthEmail {
  day: string;
  subject: string;
  body: string;
}

export interface GrowthLoopsData {
  loops: GrowthLoopItem[];
  emails: GrowthEmail[];
}

export interface PlanTask {
  t: string;
  ch: string;
  m: number;
  mod?: string;
}

export interface PlanDay {
  d: number;
  tasks: PlanTask[];
}

export interface PlanWeek {
  week: number;
  goal: string;
  days: PlanDay[];
}

export type PlanData = PlanWeek[];

export const BUYER_STATUSES = ["Found", "Saved", "Replied", "Got customers"] as const;
export type BuyerStatus = (typeof BUYER_STATUSES)[number];

export const SCOREBOARD_CHANNELS = [
  "Directories",
  "SEO",
  "Reels",
  "Pinterest",
  "LinkedIn",
  "Email",
  "Communities",
  "Partnerships",
  "Marketplace",
  "Social",
  "Product",
  "Other",
] as const;