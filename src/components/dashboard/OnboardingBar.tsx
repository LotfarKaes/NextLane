"use client";

import Link from "next/link";
import { ONBOARDING_STEPS } from "@/config/dashboard";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { currentOnboardingIndex, isOnboardingStepDone } from "@/lib/dashboardOnboarding";

export function OnboardingBar() {
  const { state, hydrated } = useDashboard();
  if (!hydrated) return <OnboardPlaceholder />;

  const currentIdx = currentOnboardingIndex(state);

  return (
    <nav id="onboard" className="onboard" aria-label="Onboarding progress">
      {ONBOARDING_STEPS.map((step, i) => {
        const done = isOnboardingStepDone(state, step.id);
        const current = i === currentIdx;
        const classes = ["ob-step", done ? "done" : "", current ? "current" : ""].filter(Boolean).join(" ");

        return (
          <span key={step.id} className="inline-flex items-center gap-2">
            <Link href={`/dashboard/${step.id}`} className={classes}>
              <i>{done ? "✓" : i + 1}</i>
              {step.label}
            </Link>
            {i < ONBOARDING_STEPS.length - 1 ? (
              <span className="ob-arrow" aria-hidden>
                ›
              </span>
            ) : null}
          </span>
        );
      })}
    </nav>
  );
}

/** Same height as onboard bar to avoid layout jump before hydration. */
function OnboardPlaceholder() {
  return <div className="onboard" aria-hidden style={{ minHeight: 46 }} />;
}