import { getDemoData } from "@/data/loadDemoData";
import type {
  BuyersData,
  GrowthLoopsData,
  LaunchPackData,
  MarketplacesData,
  OutreachData,
  PlanData,
  SeoModuleData,
} from "@/types/dashboard-modules";
import type { ChannelOpportunityRank, ChannelsData, ProductAnalysis } from "@/types/demo";
import type { ExampleId } from "@/types/demo";

type ExampleMap<T> = Record<ExampleId, T>;

function mapFor<T>(key: keyof Pick<
  ReturnType<typeof getDemoData>,
  "analysis" | "channels" | "launchPack" | "buyers" | "seo" | "outreach" | "marketplaces" | "growthLoops" | "plan"
>): ExampleMap<T> {
  return getDemoData()[key] as unknown as ExampleMap<T>;
}

export function modAnalysis(ex: ExampleId): ProductAnalysis {
  return mapFor<ProductAnalysis>("analysis")[ex];
}

export function modChannels(ex: ExampleId): ChannelsData {
  return mapFor<ChannelsData>("channels")[ex];
}

const REJECTED_FIT = [48, 44, 40] as const;

/** Full ranked list for Feature 02; falls back to top + rejected when `ranking` is absent. */
export function channelOpportunityRanking(ch: ChannelsData): ChannelOpportunityRank[] {
  if (ch.ranking?.length) return ch.ranking;
  const fromTop: ChannelOpportunityRank[] = ch.top.map((t) => ({
    name: t.name,
    fit: t.fit,
    summary: t.why.length > 110 ? `${t.why.slice(0, 107)}…` : t.why,
    effortLabel: `${t.effort} effort`,
    costLabel: t.cost === "$0" ? "Low cost" : `Cost: ${t.cost}`,
  }));
  const fromRej: ChannelOpportunityRank[] = ch.rejected.map((r, i) => ({
    name: r.name,
    fit: REJECTED_FIT[i] ?? 38,
    summary: r.reason.length > 110 ? `${r.reason.slice(0, 107)}…` : r.reason,
    effortLabel: "Medium effort",
    costLabel: "Higher cost",
  }));
  return [...fromTop, ...fromRej].sort((a, b) => b.fit - a.fit).slice(0, 5);
}

export function modLaunchPack(ex: ExampleId): LaunchPackData {
  return mapFor<LaunchPackData>("launchPack")[ex];
}

export function modBuyers(ex: ExampleId): BuyersData {
  return mapFor<BuyersData>("buyers")[ex];
}

export function modSeo(ex: ExampleId): SeoModuleData {
  return mapFor<SeoModuleData>("seo")[ex];
}

export function modOutreach(ex: ExampleId): OutreachData {
  return mapFor<OutreachData>("outreach")[ex];
}

export function modMarketplaces(ex: ExampleId): MarketplacesData {
  return mapFor<MarketplacesData>("marketplaces")[ex];
}

export function modGrowthLoops(ex: ExampleId): GrowthLoopsData {
  return mapFor<GrowthLoopsData>("growthLoops")[ex];
}

export function modPlan(ex: ExampleId): PlanData {
  return mapFor<PlanData>("plan")[ex];
}