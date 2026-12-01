import type { DashboardRoute } from "@/types/dashboard";

export const DASHBOARD_STORAGE_KEY = "ll_state_v2";

export const DASHBOARD_NAV = [
  {
    label: "Foundation",
    items: [
      { id: "setup" as const, label: "Setup", icon: "sliders" as const },
      { id: "audit" as const, label: "Website Audit", icon: "search" as const },
    ],
  },
  {
    label: "Find customers",
    items: [
      { id: "channels" as const, label: "Channel Match", icon: "target" as const },
      { id: "buyers" as const, label: "Buyer Finder", icon: "message" as const },
      { id: "outreach" as const, label: "Outreach", icon: "send" as const },
    ],
  },
  {
    label: "Get listed",
    items: [
      { id: "pack" as const, label: "Launch Pack", icon: "package" as const },
      { id: "seo" as const, label: "SEO & GEO", icon: "globe" as const },
      { id: "marketplaces" as const, label: "Marketplaces", icon: "store" as const },
    ],
  },
  {
    label: "Grow",
    items: [
      { id: "plan" as const, label: "Daily Plan", icon: "calendar" as const },
      { id: "scoreboard" as const, label: "Scoreboard", icon: "chart" as const },
    ],
  },
  {
    label: "Account",
    items: [{ id: "settings" as const, label: "Settings", icon: "gear" as const }],
  },
] as const;

export const SCREEN_TITLES: Record<DashboardRoute, string> = {
  setup: "Setup",
  audit: "Website Audit",
  channels: "Channel Match",
  buyers: "Buyer Finder",
  outreach: "Outreach",
  pack: "Launch Pack",
  seo: "SEO & GEO",
  marketplaces: "Marketplaces",
  plan: "Daily Plan",
  scoreboard: "Scoreboard",
  settings: "Settings",
};

export const DASHBOARD_ROUTES = Object.keys(SCREEN_TITLES) as DashboardRoute[];

export function isDashboardRoute(value: string): value is DashboardRoute {
  return (DASHBOARD_ROUTES as readonly string[]).includes(value);
}

/** Modules that require `state.setup` before viewing (legacy `needsSetup`). */
export const DASHBOARD_NEEDS_SETUP: Record<DashboardRoute, boolean> = {
  setup: false,
  settings: false,
  audit: true,
  channels: true,
  buyers: true,
  outreach: true,
  pack: true,
  seo: true,
  marketplaces: true,
  plan: true,
  scoreboard: true,
};

export const ONBOARDING_STEPS: { id: DashboardRoute; label: string }[] = [
  { id: "setup", label: "Setup" },
  { id: "audit", label: "Audit" },
  { id: "channels", label: "Channels" },
  { id: "plan", label: "Plan" },
  { id: "scoreboard", label: "Results" },
];