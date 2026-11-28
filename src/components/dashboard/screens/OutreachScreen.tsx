"use client";

import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modOutreach } from "@/data/dashboardMod";
import type { OutreachSequence } from "@/types/dashboard-modules";

function SequenceBlock({ seq, defaultOpen }: { seq: OutreachSequence; defaultOpen?: boolean }) {
  return (
    <details className="week-block" open={defaultOpen}>
      <summary>
        {seq.name}
        <span className="wk-goal">{seq.steps.length}-step sequence, personalized</span>
      </summary>
      <div className="week-days" style={{ padding: "4px 18px 14px" }}>
        {seq.steps.map((st) => (
          <div key={st.day + st.body.slice(0, 20)} className="seq-step">
            <div className="seq-meta">
              <span className="badge badge-blue">{st.day}</span>
              {st.subject ? <span className="seq-subject">Subject: &quot;{st.subject}&quot;</span> : null}
            </div>
            <div className="copy-block" style={{ fontSize: "0.86rem" }}>
              {st.body}
              <CopyButton text={st.body} label="Copy step" />
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}

export function OutreachScreen() {
  const { state } = useDashboard();
  const o = modOutreach(state.ex);

  return (
    <>
      <ScreenHead
        kicker="Feature 06"
        title="Outreach & creator partnership engine"
        lede="Warm audiences you can borrow: newsletters, micro-influencers and direct prospects — with short 3-step sequences that get replies, not reports of spam."
      />
      <NoteBanner kind="info">
        Rule of thumb: 3 short steps beat 1 long email. Every step gives value first — the ask comes last.
      </NoteBanner>

      <div className="subhead">Who to contact first</div>
      <div className="grid-2">
        {o.prospects.map((p) => (
          <div key={p.name} className="card card-hover">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start", marginBottom: 8 }}>
              <h3 style={{ fontSize: "0.98rem" }}>{p.name}</h3>
              <span className="badge badge-accent">{p.type}</span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span className="chip">{p.audience}</span>
            </div>
            <p style={{ fontSize: "0.86rem", marginBottom: 10 }}>{p.why}</p>
            <div className="copy-block" style={{ fontSize: "0.82rem" }}>
              {p.start}
              <CopyButton text={p.start} label="Copy opener" />
            </div>
          </div>
        ))}
      </div>

      <div className="subhead">Your sequences</div>
      <SequenceBlock seq={o.emailSeq} />
      <SequenceBlock seq={o.dmSeq} />
    </>
  );
}