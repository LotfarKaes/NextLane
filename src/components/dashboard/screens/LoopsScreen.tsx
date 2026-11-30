"use client";

import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modGrowthLoops } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { badgeClassFor } from "@/lib/dashboardBadges";

export function LoopsScreen() {
  const { state } = useDashboard();
  const g = modGrowthLoops(getActiveExampleId(state));

  return (
    <>
      <ScreenHead
        kicker="Feature 08"
        title="Viral loop & retention booster"
        lede="Stop the leaky bucket: in-product loops that turn users into a referral engine, plus the 3 welcome emails that keep new signups alive."
      />
      <NoteBanner kind="info">
        Acquisition without retention is a leaky bucket. Ship one loop + the welcome flow before chasing more traffic.
      </NoteBanner>

      <div className="subhead">Loops to add inside your product</div>
      <div className="grid-3">
        {g.loops.map((l) => (
          <div key={l.name} className="card card-hover loop-card">
            <div className="loop-head">
              <h3>{l.name}</h3>
              <div className="loop-badges">
                <span className="badge badge-muted">Effort: {l.effort}</span>
                <span className={`badge ${badgeClassFor(l.impact)}`}>Impact: {l.impact}</span>
              </div>
            </div>
            <p>{l.how}</p>
          </div>
        ))}
      </div>

      <div className="subhead">Welcome email sequence</div>
      {g.emails.map((e) => (
        <details key={e.subject} className="week-block">
          <summary>
            {e.day}
            <span className="wk-goal">{e.subject}</span>
          </summary>
          <div className="week-days" style={{ padding: "16px 18px" }}>
            <div className="seq-meta" style={{ marginBottom: 8 }}>
              <span className="badge badge-blue">Subject</span>
              <span className="seq-subject">{e.subject}</span>
            </div>
            <div className="copy-block" style={{ fontSize: "0.86rem" }}>
              {e.body}
              <CopyButton text={e.body} label="Copy email" />
            </div>
          </div>
        </details>
      ))}
    </>
  );
}