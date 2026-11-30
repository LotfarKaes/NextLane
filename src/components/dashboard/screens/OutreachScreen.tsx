"use client";

import { useMemo } from "react";
import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { OutreachPartnerCard } from "@/components/dashboard/ui/OutreachPartnerCard";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modOutreach } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { outreachFitScore } from "@/lib/outreachProspect";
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
  const o = modOutreach(getActiveExampleId(state));

  const partners = useMemo(
    () => [...o.prospects].sort((a, b) => outreachFitScore(b) - outreachFitScore(a)),
    [o.prospects],
  );

  return (
    <>
      <ScreenHead
        kicker="Feature 06"
        title="Outreach & creator partnership engine"
        lede="Influencers, bloggers, and community hosts ranked by audience fit — with openers and 3-step DM or email sequences so you partner instead of spam."
      />
      <NoteBanner kind="info">
        Rule of thumb: lead with value (free access, content swap, affiliate). Logos show where to reach them — Instagram,
        TikTok, Reddit, LinkedIn, newsletters, and more.
      </NoteBanner>

      <div className="subhead">Best creators &amp; partners for your niche</div>
      <p className="outreach-intro">
        Mixed list: micro-influencers, bloggers, group admins, and podcasts — sorted by how well their audience matches
        your buyers.
      </p>

      <div className="outreach-partner-grid">
        {partners.map((p, i) => (
          <OutreachPartnerCard key={p.name + (p.handle ?? "")} prospect={p} rank={i + 1} />
        ))}
      </div>

      <div className="subhead" style={{ marginTop: 24 }}>
        Your outreach sequences
      </div>
      <SequenceBlock seq={o.emailSeq} defaultOpen />
      <SequenceBlock seq={o.dmSeq} />
    </>
  );
}