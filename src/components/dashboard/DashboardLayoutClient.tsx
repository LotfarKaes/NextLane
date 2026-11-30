"use client";

import { Suspense, type ReactNode } from "react";
import { DashboardProvider } from "@/components/dashboard/DashboardProvider";
import { DashboardAuthGate } from "@/components/dashboard/DashboardAuthGate";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export function DashboardLayoutClient({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="auth-gate-loading" role="status">
          <div className="auth-gate-spinner" />
          <span>Loading…</span>
        </div>
      }
    >
      <DashboardAuthGate>
        <DashboardProvider>
          <DashboardShell>{children}</DashboardShell>
        </DashboardProvider>
      </DashboardAuthGate>
    </Suspense>
  );
}