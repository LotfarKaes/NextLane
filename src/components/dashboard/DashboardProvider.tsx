"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DASHBOARD_STORAGE_KEY } from "@/config/dashboard";
import { getDemoData } from "@/data/loadDemoData";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { DEFAULT_DASHBOARD_STATE, replaceDashboardSnapshot, useDashboardState } from "@/hooks/useDashboardState";
import type { DashboardState } from "@/types/dashboard";
import type { DemoExample, ExampleId } from "@/types/demo";

export type ToastItem = { id: number; message: string };

type DashboardContextValue = {
  state: DashboardState;
  hydrated: boolean;
  markViewed: ReturnType<typeof useDashboardState>["markViewed"];
  setStatePersisted: ReturnType<typeof useDashboardState>["setStatePersisted"];
  setExample: (id: ExampleId) => void;
  resetDemo: () => void;
  toast: (message: string) => void;
  toasts: ToastItem[];
  currentExample: DemoExample | undefined;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const { state, hydrated, markViewed, setStatePersisted } = useDashboardState();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const setExample = useCallback(
    (id: ExampleId) => {
      setStatePersisted((prev) => ({ ...prev, ex: id, setup: null }));
    },
    [setStatePersisted],
  );

  const resetDemo = useCallback(() => {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_STATE)) as DashboardState;
    try {
      localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      /* ignore */
    }
    replaceDashboardSnapshot(fresh);
  }, []);

  const currentExample = useMemo(() => {
    const data = getDemoData();
    const id = getActiveExampleId(state);
    return data.examples.find((e) => e.id === id) ?? data.examples[0];
  }, [state.ex, state.setup]);

  const value = useMemo(
    () => ({
      state,
      hydrated,
      markViewed,
      setStatePersisted,
      setExample,
      resetDemo,
      toast,
      toasts,
      currentExample,
      sidebarOpen,
      setSidebarOpen,
    }),
    [
      state,
      hydrated,
      markViewed,
      setStatePersisted,
      setExample,
      resetDemo,
      toast,
      toasts,
      currentExample,
      sidebarOpen,
    ],
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}