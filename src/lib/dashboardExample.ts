import { getDemoData } from "@/data/loadDemoData";
import type { DashboardState } from "@/types/dashboard";
import type { DemoExample, ExampleId } from "@/types/demo";

/** Which demo dataset drives modules — setup wins over bare `ex` (avoids stale localStorage). */
export function getActiveExampleId(state: DashboardState): ExampleId {
  return state.setup?.exampleId ?? state.ex;
}

export function getActiveExample(state: DashboardState): DemoExample | undefined {
  const id = getActiveExampleId(state);
  return getDemoData().examples.find((e) => e.id === id);
}

export function resolveExampleIdFromSetup(
  state: DashboardState,
  fields: { productName: string; site: string },
): ExampleId {
  const data = getDemoData();
  const site = fields.site.trim().toLowerCase();
  const name = fields.productName.trim().toLowerCase();
  const bySite = data.examples.find((e) => e.site.toLowerCase() === site);
  if (bySite) return bySite.id;
  const byName = data.examples.find((e) => e.productName.toLowerCase() === name);
  if (byName) return byName.id;
  return state.ex;
}