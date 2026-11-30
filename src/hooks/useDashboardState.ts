"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DASHBOARD_STORAGE_KEY } from "@/config/dashboard";
import type { DashboardRoute, DashboardState } from "@/types/dashboard";

export const DEFAULT_DASHBOARD_STATE: DashboardState = {
  ex: "svenskaflow",
  setup: null,
  tasks: {},
  buyer: {},
  pack: {},
  edits: {},
  results: {},
  mode: {},
  viewed: {},
};

type Listener = () => void;

let snapshot: DashboardState = DEFAULT_DASHBOARD_STATE;
let hydratedFromStorage = false;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readSnapshot(): DashboardState {
  if (typeof window === "undefined") return DEFAULT_DASHBOARD_STATE;
  if (!hydratedFromStorage) {
    hydratedFromStorage = true;
    try {
      const raw = localStorage.getItem(DASHBOARD_STORAGE_KEY);
      if (raw) {
        snapshot = { ...DEFAULT_DASHBOARD_STATE, ...JSON.parse(raw) };
      } else {
        snapshot = JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_STATE));
      }
    } catch {
      snapshot = JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_STATE));
    }
  }
  return snapshot;
}

function writeSnapshot(next: DashboardState) {
  snapshot = next;
  try {
    localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* private mode */
  }
  emit();
}

/** Replace in-memory snapshot after a full reset without reading localStorage again. */
export function replaceDashboardSnapshot(next: DashboardState) {
  snapshot = next;
  hydratedFromStorage = true;
  emit();
}

export function useDashboardState() {
  const state = useSyncExternalStore(subscribe, readSnapshot, () => DEFAULT_DASHBOARD_STATE);

  const hydrated = useSyncExternalStore(
    subscribe,
    () => hydratedFromStorage,
    () => false,
  );

  const persist = useCallback((next: DashboardState) => {
    writeSnapshot(next);
  }, []);

  const setStatePersisted = useCallback((updater: (prev: DashboardState) => DashboardState) => {
    writeSnapshot(updater(readSnapshot()));
  }, []);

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