import type { ExampleId, ResultWeekRow } from "@/types/demo";

export type DashboardRoute =
  | "setup"
  | "audit"
  | "channels"
  | "buyers"
  | "outreach"
  | "pack"
  | "seo"
  | "marketplaces"
  | "loops"
  | "plan"
  | "scoreboard"
  | "settings";

export type SetupFormState = {
  exampleId: ExampleId;
  productName: string;
  description: string;
  customer: string;
  price: string;
  businessType: string;
  hours: number;
  budget: string;
  site: string;
};

/** Persisted in `localStorage` under `ll_state_v2` (legacy key). */
export type DashboardState = {
  ex: ExampleId;
  setup: SetupFormState | null;
  tasks: Record<string, Record<string, boolean>>;
  buyer: Record<string, Record<string, string>>;
  pack: Record<string, Record<string, boolean[]>>;
  edits: Record<string, Record<string, string>>;
  results: Partial<Record<ExampleId, ResultWeekRow[]>>;
  mode: Record<string, "a" | "b">;
  viewed: Partial<Record<DashboardRoute, boolean>>;
};