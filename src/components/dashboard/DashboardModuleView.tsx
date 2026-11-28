"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DASHBOARD_NEEDS_SETUP } from "@/config/dashboard";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { AuditScreen } from "@/components/dashboard/screens/AuditScreen";
import { BuyersScreen } from "@/components/dashboard/screens/BuyersScreen";
import { ChannelsScreen } from "@/components/dashboard/screens/ChannelsScreen";
import { LoopsScreen } from "@/components/dashboard/screens/LoopsScreen";
import { MarketplacesScreen } from "@/components/dashboard/screens/MarketplacesScreen";
import { OutreachScreen } from "@/components/dashboard/screens/OutreachScreen";
import { PackScreen } from "@/components/dashboard/screens/PackScreen";
import { PlanScreen } from "@/components/dashboard/screens/PlanScreen";
import { ScoreboardScreen } from "@/components/dashboard/screens/ScoreboardScreen";
import { SeoScreen } from "@/components/dashboard/screens/SeoScreen";
import { SettingsScreen } from "@/components/dashboard/screens/SettingsScreen";
import { SetupScreen } from "@/components/dashboard/screens/SetupScreen";
import type { DashboardRoute } from "@/types/dashboard";

export function DashboardModuleView({ module }: { module: DashboardRoute }) {
  const router = useRouter();
  const { state, hydrated, toast } = useDashboard();

  useEffect(() => {
    if (!hydrated) return;
    if (DASHBOARD_NEEDS_SETUP[module] && !state.setup) {
      toast("Start by describing your product first");
      router.replace("/dashboard/setup");
    }
  }, [hydrated, module, state.setup, router, toast]);

  if (!hydrated) {
    return (
      <div className="screen-head">
        <p className="lede">Loading your saved demo state…</p>
      </div>
    );
  }

  if (DASHBOARD_NEEDS_SETUP[module] && !state.setup) {
    return null;
  }

  switch (module) {
    case "setup":
      return <SetupScreen />;
    case "audit":
      return <AuditScreen />;
    case "channels":
      return <ChannelsScreen />;
    case "buyers":
      return <BuyersScreen />;
    case "outreach":
      return <OutreachScreen />;
    case "pack":
      return <PackScreen />;
    case "seo":
      return <SeoScreen />;
    case "marketplaces":
      return <MarketplacesScreen />;
    case "loops":
      return <LoopsScreen />;
    case "plan":
      return <PlanScreen />;
    case "scoreboard":
      return <ScoreboardScreen />;
    case "settings":
      return <SettingsScreen />;
    default:
      return null;
  }
}