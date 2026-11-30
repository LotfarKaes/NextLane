/** Demo dataset keys for the three sample products (matches legacy data.json). */
export type ExampleId = "fokus" | "glow" | "pixel" | "laxicon" | "svenskaflow";

export type ExampleDataMap<T> = Record<ExampleId, T>;

export interface DemoExample {
  id: ExampleId;
  productName: string;
  description: string;
  customer: string;
  price: string;
  businessType: string;
  hours: number;
  budget: string;
  site: string;
}

export interface IcpProfile {
  name: string;
  traits: string;
  pains: string;
  where: string[];
}

export interface CompetitorRow {
  name: string;
  pricing: string;
  positioning: string;
  strength: string;
  weakness: string;
  yourGap: string;
}

export interface ProductAnalysis {
  currentHeadline: string;
  verdict: string;
  rewrites: string[];
  icp: IcpProfile[];
  competitors: CompetitorRow[];
  positioning: string;
}

export interface ChannelMatch {
  rank: number;
  name: string;
  fit: number;
  effort: string;
  timeToResult: string;
  cost: string;
  why: string;
}

export interface RejectedChannel {
  name: string;
  reason: string;
}

export interface ChannelOpportunityRank {
  name: string;
  fit: number;
  summary: string;
  effortLabel: string;
  costLabel: string;
}

export interface ChannelsData {
  ranking?: ChannelOpportunityRank[];
  top: ChannelMatch[];
  rejected: RejectedChannel[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DemoPricingPlan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  tagline: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface CoachTemplates {
  doMore: string;
  keepTesting: string;
  stop: string;
  convLow: string;
  convGood: string;
}

export interface ResultWeekRow {
  week: string;
  visitors: number;
  signups: number;
  customers: number;
  hours: number;
  top: string;
}

export type ResultsSeries = ExampleDataMap<ResultWeekRow[]>;

/**
 * Nested module payloads (launch pack, buyers, SEO, …) are large.
 * Dashboard screens use typed helpers in `types/dashboard-modules.ts` and `data/dashboardMod.ts`.
 */
export type ModulePayload = Record<string, unknown>;

export interface DemoData {
  version: string;
  demoNote: string;
  analyzingMessages: string[];
  examples: DemoExample[];
  analysis: ExampleDataMap<ProductAnalysis>;
  channels: ExampleDataMap<ChannelsData>;
  launchPack: ExampleDataMap<ModulePayload>;
  buyers: ExampleDataMap<ModulePayload>;
  seo: ExampleDataMap<ModulePayload>;
  outreach: ExampleDataMap<ModulePayload>;
  marketplaces: ExampleDataMap<ModulePayload>;
  growthLoops: ExampleDataMap<ModulePayload>;
  plan: ExampleDataMap<ModulePayload>;
  results: ResultsSeries;
  results2: ResultsSeries;
  coach: CoachTemplates;
  pricing: DemoPricingPlan[];
  faq: FaqItem[];
}