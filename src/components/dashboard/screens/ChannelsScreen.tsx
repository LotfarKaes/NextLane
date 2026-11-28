"use client";

import Link from "next/link";
import { FitRing } from "@/components/dashboard/ui/FitRing";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modChannels } from "@/data/dashboardMod";

export function ChannelsScreen() {
  const { state } = useDashboard();
  const ch = modChannels(state.ex);

  return (
    <>
      <ScreenHead
        kicker="Feature 02"
        title="Channel-fit & buyer match engine"
        lede="Your price point and audience, matched to the two channels that deserve 100% of your effort this month — and the ones to skip."
      />
      <NoteBanner kind="info">
        Focus rule: beginners fail by doing everything at once. Run these two channels for 30 days before touching
        anything else.
      </NoteBanner>

      {ch.top.map((c) => (
        <div key={c.rank} className="channel-card" style={{ marginBottom: 14 }}>
          <span className="rank-badge">Top pick #{c.rank}</span>
          <FitRing score={c.fit} />
          <div style={{ flex: 1 }}>
            <h3>{c.name}</h3>
            <div className="channel-meta">
              <span className="chip">Effort: {c.effort}</span>
              <span className="chip">First result: {c.timeToResult}</span>
              <span className="chip">Cost: {c.cost}</span>
            </div>
            <p className="channel-why">{c.why}</p>
          </div>
        </div>
      ))}

      <details className="week-block" style={{ marginTop: 18 }}>
        <summary>
          Why not the others?{" "}
          <span className="wk-goal">{ch.rejected.length} channels rejected with reasons</span>
        </summary>
        <div className="week-days" style={{ padding: "6px 18px" }}>
          {ch.rejected.map((r) => (
            <div key={r.name} className="cc-line" style={{ padding: "8px 0", borderTop: "1px solid var(--border)" }}>
              <b className="w">{r.name}</b>
              <span>{r.reason}</span>
            </div>
          ))}
        </div>
      </details>

      <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
        <Link href="/dashboard/plan" className="btn btn-primary btn-lg no-underline hover:no-underline">
          Build my 30-day plan
        </Link>
        <Link href="/dashboard/audit" className="btn btn-ghost btn-lg no-underline hover:no-underline">
          Back to audit
        </Link>
      </div>
    </>
  );
}