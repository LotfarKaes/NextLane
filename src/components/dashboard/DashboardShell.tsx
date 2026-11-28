"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar";
import { OnboardingBar } from "@/components/dashboard/OnboardingBar";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { isDashboardRoute } from "@/config/dashboard";
import type { DashboardRoute } from "@/types/dashboard";

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { markViewed, hydrated } = useDashboard();

  useEffect(() => {
    if (!hydrated || !pathname) return;
    const segment = pathname.replace(/^\/dashboard\/?/, "").split("/")[0];
    if (segment && isDashboardRoute(segment)) {
      markViewed(segment as DashboardRoute);
    }
  }, [pathname, markViewed, hydrated]);

  return (
  <div className="app-shell">
    <DashboardSidebar />
    <div className="main-wrap">
      <DashboardTopbar />
      <OnboardingBar />
      <main id="screen" className="screen">
        {children}
      </main>
    </div>
    <div id="toast-wrap" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2" />
  </div>
  );
}