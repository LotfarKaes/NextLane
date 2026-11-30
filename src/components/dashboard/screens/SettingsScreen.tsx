"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Modal } from "@/components/dashboard/ui/Modal";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { getDemoData } from "@/data/loadDemoData";

export function SettingsScreen() {
  const router = useRouter();
  const { state, resetDemo, toast, currentExample } = useDashboard();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);
  const data = getDemoData();
  const ex = currentExample!;
  const s = state.setup;

  return (
    <>
      <ScreenHead kicker="Account" title="Settings" lede="Demo preferences. Everything is stored in your browser only — reset any time." />

      {user ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginBottom: 8 }}>Signed in</h3>
          <p style={{ fontSize: "0.88rem", marginBottom: 4 }}>
            <b>{user.fullName}</b> — {user.email}
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <span className="chip">{user.provider === "google" ? "Google" : "Email"}</span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              logout();
              router.push("/login");
              toast("Logged out");
            }}
          >
            Log out
          </button>
        </div>
      ) : null}

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 8 }}>Project</h3>
        {s ? (
          <>
            <p style={{ fontSize: "0.88rem", marginBottom: 4 }}>
              <b>{s.productName}</b> — {s.description}
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              <span className="chip">{s.businessType}</span>
              <span className="chip">{s.price}</span>
              <span className="chip">{s.hours} h/week</span>
              <span className="chip">{s.budget} budget</span>
            </div>
            <Link href="/dashboard/setup" className="btn btn-ghost btn-sm no-underline hover:no-underline">
              Edit & re-run analysis
            </Link>
          </>
        ) : (
          <>
            <p style={{ fontSize: "0.88rem", marginBottom: 14 }}>
              No setup yet — currently showing example &quot;{ex.productName}&quot;.
            </p>
            <Link href="/dashboard/setup" className="btn btn-primary btn-sm no-underline hover:no-underline">
              Describe your product
            </Link>
          </>
        )}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="settings-row">
          <div className="sr-label">
            <b>Theme</b>
            <span>Applies instantly and is remembered</span>
          </div>
          <div className="seg">
            <button type="button" className={theme === "light" ? "active" : ""} onClick={() => setTheme("light")}>
              Light
            </button>
            <button type="button" className={theme === "dark" ? "active" : ""} onClick={() => setTheme("dark")}>
              Dark
            </button>
          </div>
        </div>
        <div className="settings-row">
          <div className="sr-label">
            <b>Demo data</b>
            <span>Clears progress, tasks, logs and your setup form</span>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>
            Reset demo data
          </button>
        </div>
        <div className="settings-row">
          <div className="sr-label">
            <b>Data source</b>
            <span>{data.demoNote}</span>
          </div>
          <span className="badge badge-muted">localStorage only</span>
        </div>
      </div>

      <div className="upgrade-card">
        <h3>Upgrade to Pro — $29/mo</h3>
        <p>
          Unlimited projects, all 9 modules, full 30-day plans, CSV exports and client-ready reports. In this demo the
          button does nothing — in the real product it opens checkout.
        </p>
        <button type="button" className="btn" onClick={() => toast("This is a demo — no payment, no backend, nothing to upgrade")}>
          Upgrade (simulated)
        </button>
      </div>

      {confirmReset ? (
        <Modal title="Reset demo data?" onClose={() => setConfirmReset(false)}>
          <p style={{ fontSize: "0.9rem", color: "var(--text-2)", marginBottom: 18 }}>
            This clears your setup form, checked tasks, community statuses, checklist progress and weekly logs. The demo
            returns to its original state.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                resetDemo();
                setConfirmReset(false);
                router.push("/dashboard/setup");
                toast("Demo data reset");
              }}
            >
              Yes, reset
            </button>
          </div>
        </Modal>
      ) : null}
    </>
  );
}