"use client";

import { useCallback, useEffect, useState } from "react";
import { DASHBOARD_STORAGE_KEY } from "@/config/dashboard";
import type { DashboardRoute, DashboardState } from "@/types/dashboard";

export const DEFAULT_DASHBOARD_STATE: DashboardState = {
  ex: "fokus",
  setup: null,
  tasks: {},
  buyer: {},
  pack: {},
  edits: {},
  results: {},
  mode: {},
  viewed: {},
};

function loadState(): DashboardState {
  if (typeof window === "undefined") return { ...DEFAULT_DASHBOARD_STATE, viewed: {} };
  try {
    const raw = localStorage.getItem(DASHBOARD_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_DASHBOARD_STATE, ...JSON.parse(raw) };
    }
  } catch {
    /* ignore */
  }
  return JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_STATE));
}

export function useDashboardState() {
  const [state, setState] = useState<DashboardState>(DEFAULT_DASHBOARD_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: DashboardState) => {
    setState(next);
    try {
      localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
  }, []);

  const setStatePersisted = useCallback(
    (updater: (prev: DashboardState) => DashboardState) => {
      setState((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    },
    [],
  );

  const markViewed = useCallback(
    (route: DashboardRoute) => {
      setStatePersisted((prev) => ({
        ...prev,
        viewed: { ...prev.viewed, [route]: true },
      }));
    },
    [setStatePersisted],
  );

  return { state, hydrated, persist, setStatePersisted, markViewed };
}