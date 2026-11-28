"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { miniDemoSection } from "@/config/marketing";
import { matchChannels, type MatchedChannel } from "@/lib/miniDemo";
import { SectionHead } from "@/components/marketing/SectionHead";

export function MiniDemoSection() {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [showStatus, setShowStatus] = useState(false);
  const [channels, setChannels] = useState<MatchedChannel[] | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showCta, setShowCta] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;

    const value = input.trim() || "your product";
    setBusy(true);
    setShowResult(false);
    setShowCta(false);
    setShowStatus(true);
    setStatusText(`Matching channels for "${value}"`);
    setChannels(null);

    window.setTimeout(() => {
      setChannels(matchChannels(value));
      setShowStatus(false);
      setShowResult(true);
      setShowCta(true);
      setBusy(false);
    }, 1200);
  }

  return (
    <section className="section border-y border-border bg-card" id="demo">
      <div className="wrap">
        <SectionHead
          eyebrow={miniDemoSection.eyebrow}
          title={miniDemoSection.title}
          description={miniDemoSection.description}
        />
        <div className="minidemo-box">
          <form className="minidemo-form" onSubmit={onSubmit}>
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={miniDemoSection.inputPlaceholder}
              aria-label="Your product"
            />
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {miniDemoSection.submitLabel}
            </button>
          </form>
          <div className={`md-status ${showStatus ? "show" : ""}`}>
            {statusText}
            <span className="dots" />
          </div>
          <div className={`minidemo-result ${showResult ? "show" : ""}`}>
            {channels?.map((c) => (
              <div key={c.rank} className="md-channel">
                <span className="md-rank">{c.rank}</span>
                <div className="md-body">
                  <b>{c.name}</b>
                  <span>{c.why}</span>
                </div>
                <div className="md-fit">
                  <b>{c.fit}%</b>
                  <span>fit</span>
                </div>
              </div>
            ))}
          </div>
          {showCta ? (
            <div className="md-cta">
              <Link href="/dashboard">{miniDemoSection.ctaLabel}</Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}