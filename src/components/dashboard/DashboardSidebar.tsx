"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { DASHBOARD_NAV } from "@/config/dashboard";
import { DashboardNavIcon } from "@/components/dashboard/DashboardNavIcon";
import { useDashboard } from "@/components/dashboard/DashboardProvider";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useDashboard();
  const activeId = pathname?.replace(/^\/dashboard\/?/, "").split("/")[0] ?? "setup";

  return (
    <aside id="sidebar" className={`sidebar${sidebarOpen ? " open" : ""}`} aria-label="Dashboard navigation">
      <div className="sidebar-head">
        <BrandLogo compact />
        <button
          type="button"
          className="sidebar-close"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        >
          ×
        </button>
      </div>

      {DASHBOARD_NAV.map((group) => (
        <div key={group.label} className="nav-group">
          <div className="nav-group-label">{group.label}</div>
          {group.items.map((item) => {
            const href = `/dashboard/${item.id}`;
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={href}
                className={`nav-item${isActive ? " active" : ""}`}
                data-nav={item.id}
                onClick={() => setSidebarOpen(false)}
              >
                <DashboardNavIcon id={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}

    </aside>
  );
}