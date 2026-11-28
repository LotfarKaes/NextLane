"use client";

import { CopyBlock, CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modAnalysis } from "@/data/dashboardMod";

export function AuditScreen() {
  const { state, currentExample } = useDashboard();
  const ex = currentExample!;
  const a = modAnalysis(state.ex);

  return (
    <>
      <ScreenHead
        kicker="Feature 01"
        title="Website positioning & competitor analyzer"
        lede={`A simulated scan of ${ex.site}: the 5-second messaging test, sharper headlines, defined buyer profiles and your direct competitors.`}
      />
      <NoteBanner kind="warn">
        This is a simulated scan of <b>{ex.site}</b>. In the real product your live site is crawled the same way — verify
        every suggestion before shipping.
      </NoteBanner>

      <div className="subhead">The 5-second test</div>
      <div className="card">
        <div className="bad-headline">{a.currentHeadline}</div>
        <div className="verdict">
          <b>Verdict:</b> {a.verdict}
        </div>
      </div>

      <div className="subhead">Rewritten headlines</div>
      <div className="card">
        {a.rewrites.map((r, i) => (
          <div key={i} className="rewrite-item">
            <span className="rw-num">{i + 1}</span>
            <p>{r}</p>
            <CopyButton text={r} />
          </div>
        ))}
      </div>

      <div className="subhead">Clear customer profiles</div>
      <div className="grid-2">
        {a.icp.map((p) => (
          <div key={p.name} className="card card-hover">
            <h3>{p.name}</h3>
            <p style={{ fontSize: "0.86rem", margin: "8px 0" }}>
              <b style={{ color: "var(--text)" }}>Who:</b> {p.traits}
            </p>
            <p style={{ fontSize: "0.86rem", marginBottom: 10 }}>
              <b style={{ color: "var(--text)" }}>Pain:</b> {p.pains}
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {p.where.map((w) => (
                <span key={w} className="chip">
                  {w}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="subhead">Direct competitors ({a.competitors.length} found)</div>
      <div className="grid-2">
        {a.competitors.map((c) => (
          <div key={c.name} className="card card-hover comp-card">
            <div className="cc-head">
              <h3>{c.name}</h3>
              <span className="badge badge-muted">{c.pricing}</span>
            </div>
            <div className="cc-pos">{c.positioning}</div>
            <div className="cc-line">
              <b className="s">Strength</b>
              <span>{c.strength}</span>
            </div>
            <div className="cc-line">
              <b className="w">Weakness</b>
              <span>{c.weakness}</span>
            </div>
            <div className="cc-gap">
              <b>Your gap</b>
              {c.yourGap}
            </div>
          </div>
        ))}
      </div>

      <div className="subhead">Your positioning statement</div>
      <div className="copy-block" style={{ fontSize: "0.95rem" }}>
        {a.positioning}
        <CopyButton text={a.positioning} label="Copy statement" />
      </div>
    </>
  );
}