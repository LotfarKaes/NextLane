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
                {"num" in item && item.num ? <span className="nav-num">{item.num}</span> : null}
              </Link>
            );
          })}
        </div>
      ))}

      <div className="sidebar-foot">
        <div className="card">
          <h4>All data is simulated</h4>
          <p>This demo never calls an AI or crawls a site. Every screen runs on local sample data.</p>
          <Link href="/" className="btn btn-soft btn-sm btn-block no-underline hover:no-underline">
            <DashboardNavIcon id="home" size={14} />
            Back to landing page
          </Link>
        </div>
      </div>
    </aside>
  );
}