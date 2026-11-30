import type { Metadata } from "next";
import "@/styles/dashboard-shell.css";
import "@/styles/dashboard-screens.css";
import { DashboardProvider } from "@/components/dashboard/DashboardProvider";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { dashboardMetadata } from "@/lib/metadata";

export const metadata: Metadata = dashboardMetadata(
  "Dashboard",
  "Interactive demo — setup, audit, channels, 30-day plan, and scoreboard. All data simulated in the browser.",
);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProvider>
  );
}