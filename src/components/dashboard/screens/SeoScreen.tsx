"use client";

import { useMemo, useState } from "react";
import { CopyBlock, CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modSeo } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";

type TabId = "comp" | "alt" | "faq";

export function SeoScreen() {
  const { state } = useDashboard();
  const s = modSeo(getActiveExampleId(state));
  const [tab, setTab] = useState<TabId>("comp");

  const faqSchema = useMemo(
    () =>
      JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
        null,
        2,
      ),
    [s.faq],
  );

  return (
    <>
      <ScreenHead
        kicker="Feature 05"
        title="Bottom-funnel SEO & AI search (GEO)"
        lede="Pages that catch buyers comparing tools on Google — and answer snippets that ChatGPT and Gemini can quote. Bottom-funnel first: comparisons, alternatives, FAQ."
      />
      <NoteBanner kind="info">
        GEO = Generative Engine Optimization. AI assistants cite pages that state prices, comparisons and clear answers in
        plain text.
      </NoteBanner>

      <div className="tabs">
        <button type="button" className={`tab${tab === "comp" ? " active" : ""}`} onClick={() => setTab("comp")}>
          Comparison pages ({s.comparisons.length})
        </button>
        <button type="button" className={`tab${tab === "alt" ? " active" : ""}`} onClick={() => setTab("alt")}>
          Alternatives pages ({s.alternatives.length})
        </button>
        <button type="button" className={`tab${tab === "faq" ? " active" : ""}`} onClick={() => setTab("faq")}>
          FAQ + GEO kit
        </button>
      </div>

      {tab === "comp" ? (
        <div className="tabpane active">
          {s.comparisons.map((c) => (
            <div key={c.title} className="card page-card" style={{ marginBottom: 14 }}>
              <h3>{c.title}</h3>
              <div className="pg-keyword" style={{ marginTop: 8 }}>
                <span className="chip">Target keyword: {c.keyword}</span>
              </div>
              <div className="subhead" style={{ marginTop: 14 }}>
                Meta description
              </div>
              <div className="copy-block" style={{ fontSize: "0.82rem" }}>
                {c.meta}
                <CopyButton text={c.meta} label="Copy meta" />
              </div>
              <div className="subhead">Page outline</div>
              <ol className="pg-outline">
                {c.outline.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ol>
              <div className="subhead">Ready intro paragraph</div>
              <CopyBlock text={c.intro} copyLabel="Copy intro" />
            </div>
          ))}
        </div>
      ) : null}

      {tab === "alt" ? (
        <div className="tabpane active">
          {s.alternatives.map((c) => (
            <div key={c.title} className="card page-card" style={{ marginBottom: 14 }}>
              <h3>{c.title}</h3>
              <div className="pg-keyword" style={{ marginTop: 8 }}>
                <span className="chip">Target keyword: {c.keyword}</span>
              </div>
              <div className="subhead" style={{ marginTop: 14 }}>
                Meta description
              </div>
              <div className="copy-block" style={{ fontSize: "0.82rem" }}>
                {c.meta}
                <CopyButton text={c.meta} label="Copy meta" />
              </div>
              <div className="subhead">Section outline</div>
              <ol className="pg-outline">
                {c.outline.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "faq" ? (
        <div className="tabpane active">
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
            <CopyButton
              text={faqSchema}
              label="Copy FAQ schema (JSON-LD)"
              toastMessage="FAQ JSON-LD schema copied"
              className="btn btn-soft btn-sm"
            />
          </div>
          {s.faq.map((f) => (
            <div key={f.q} className="card" style={{ marginBottom: 12 }}>
              <h3 style={{ fontSize: "0.95rem", marginBottom: 8 }}>{f.q}</h3>
              <div className="copy-block" style={{ fontSize: "0.86rem" }}>
                {f.a}
                <CopyButton text={f.a} />
              </div>
            </div>
          ))}
          <div className="subhead">How to show up inside ChatGPT answers</div>
          <div className="card">
            {s.geoTips.map((t) => (
              <div key={t} className="cc-line">
                <b className="s">Tip</b>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}