import { SCREEN_TITLES } from "@/config/dashboard";
import type { DashboardRoute } from "@/types/dashboard";

const MODULE_LEDE: Partial<Record<DashboardRoute, string>> = {
  setup: "Describe your product and pick a sample project. Full setup UI arrives in Step 9.",
  audit: "Website audit scores and fixes will load from demo data in Step 9.",
  channels: "Channel match cards and fit scores come in Step 9.",
  buyers: "Buyer finder threads and statuses come in Step 9.",
  outreach: "Outreach drafts and send flows come in Step 9.",
  pack: "Launch pack checklists come in Step 9.",
  seo: "SEO & GEO suggestions come in Step 9.",
  marketplaces: "Marketplace listings come in Step 9.",
  loops: "Growth loop playbooks come in Step 9.",
  plan: "30-day task plan comes in Step 9.",
  scoreboard: "Scoreboard metrics come in Step 9.",
  settings: "Reset demo and export options come in Step 9.",
};

export function DashboardModulePlaceholder({ module }: { module: DashboardRoute }) {
  const title = SCREEN_TITLES[module];
  const lede = MODULE_LEDE[module] ?? "This module will be ported from legacy app.js in Step 9.";

  return (
    <div className="screen-head">
      <span className="kicker">Step 8 shell</span>
      <h2>{title}</h2>
      <p className="lede">{lede}</p>
      <div className="card mt-6 p-5">
        <p className="m-0 text-sm text-fg-secondary">
          You are on <code className="text-fg">/dashboard/{module}</code>. Navigation, top bar, and onboarding
          progress are wired; screen content is a placeholder until Step 9.
        </p>
      </div>
    </div>
  );
}