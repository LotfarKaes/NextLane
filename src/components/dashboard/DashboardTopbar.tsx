"use client";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DashboardNavIcon } from "@/components/dashboard/DashboardNavIcon";
import { useDashboard } from "@/components/dashboard/DashboardProvider";

export function DashboardTopbar() {
  const { state, hydrated, currentExample, setSidebarOpen } = useDashboard();

  const name =
    (hydrated && state.setup?.productName) || currentExample?.productName || "Demo";
  const initial = (name || "L").charAt(0).toUpperCase();
  const type = currentExample?.businessType ?? "";
  const price = currentExample?.price ?? "";

  return (
    <header id="topbar" className="topbar">
      <button
        type="button"
        className="burger"
        aria-label="Open menu"
        onClick={() => setSidebarOpen(true)}
      >
        <DashboardNavIcon id="menu" size={18} />
      </button>

      <div className="topbar-project">
        <b>{name}</b>
        {type || price ? (
          <span className="badge badge-muted">
            {type}
            {type && price ? " · " : null}
            {price}
          </span>
        ) : null}
      </div>

      <span className="demo-badge">
        <i aria-hidden />
        <span>Demo mode: data is simulated</span>
      </span>

      <div className="topbar-right">
        <ThemeToggle />
        <div className="avatar" title={name}>
          {initial}
        </div>
      </div>
    </header>
  );
}