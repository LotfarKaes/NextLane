"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getDemoData } from "@/data/loadDemoData";
import { useDashboardState } from "@/hooks/useDashboardState";
import type { DashboardState } from "@/types/dashboard";
import type { DemoExample } from "@/types/demo";

type DashboardContextValue = {
  state: DashboardState;
  hydrated: boolean;
  markViewed: ReturnType<typeof useDashboardState>["markViewed"];
  currentExample: DemoExample | undefined;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const { state, hydrated, markViewed } = useDashboardState();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentExample = useMemo(() => {
    const data = getDemoData();
    return data.examples.find((e) => e.id === state.ex) ?? data.examples[0];
  }, [state.ex]);

  const value = useMemo(
    () => ({
      state,
      hydrated,
      markViewed,
      currentExample,
      sidebarOpen,
      setSidebarOpen,
    }),
    [state, hydrated, markViewed, currentExample, sidebarOpen],
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}