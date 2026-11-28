import { ONBOARDING_STEPS } from "@/config/dashboard";
import type { DashboardState } from "@/types/dashboard";

function taskDoneCount(state: DashboardState): number {
  const t = state.tasks[state.ex] ?? {};
  return Object.keys(t).filter((k) => t[k]).length;
}

export function isOnboardingStepDone(state: DashboardState, stepId: (typeof ONBOARDING_STEPS)[number]["id"]): boolean {
  switch (stepId) {
    case "setup":
      return !!state.setup;
    case "audit":
      return !!state.viewed.audit;
    case "channels":
      return !!state.viewed.channels;
    case "plan":
      return taskDoneCount(state) > 0;
    case "scoreboard":
      return (state.results[state.ex] ?? []).length > 0;
    default:
      return false;
  }
}

export function currentOnboardingIndex(state: DashboardState): number {
  const idx = ONBOARDING_STEPS.findIndex((s) => !isOnboardingStepDone(state, s.id));
  return idx === -1 ? ONBOARDING_STEPS.length - 1 : idx;
}