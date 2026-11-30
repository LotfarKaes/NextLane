import type { Metadata } from "next";
import "@/styles/dashboard-shell.css";
import "@/styles/dashboard-screens.css";
import "@/styles/auth.css";
import { DashboardLayoutClient } from "@/components/dashboard/DashboardLayoutClient";
import { dashboardMetadata } from "@/lib/metadata";

export const metadata: Metadata = dashboardMetadata(
  "Dashboard",
  "Interactive demo — setup, audit, channels, 30-day plan, and scoreboard. All data simulated in the browser.",
);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}