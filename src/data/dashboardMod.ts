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
import type { ChannelsData, ProductAnalysis } from "@/types/demo";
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