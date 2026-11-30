"use client";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DashboardNavIcon } from "@/components/dashboard/DashboardNavIcon";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { useAuth } from "@/components/providers/AuthProvider";

export function DashboardTopbar() {
  const { state, hydrated, currentExample, setSidebarOpen } = useDashboard();
  const { user: authUser } = useAuth();

  const productName =
    (hydrated && state.setup?.productName) || currentExample?.productName || "Demo";
  const name = authUser?.fullName ?? productName;
  const initial = (authUser?.fullName || productName || "L").charAt(0).toUpperCase();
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
        <b>{productName}</b>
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
        <div className="avatar" title={authUser ? `${authUser.fullName} (${authUser.email})` : name}>
          {initial}
        </div>
      </div>
    </header>
  );
}