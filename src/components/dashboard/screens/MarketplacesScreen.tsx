"use client";

import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modMarketplaces } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { badgeClassFor } from "@/lib/dashboardBadges";

export function MarketplacesScreen() {
  const { state } = useDashboard();
  const m = modMarketplaces(getActiveExampleId(state));

  return (
    <>
      <ScreenHead
        kicker="Feature 07"
        title="Integration & app marketplace launcher"
        lede="Listed inside ecosystems that already have buyers with credit cards out. Each card is a full store listing plus the setup steps to get approved."
      />
      <NoteBanner kind="info">
        Marketplace traffic is pre-qualified: people browsing a store already need a tool — your job is only to look
        credible.
      </NoteBanner>

      <div className="grid-2">
        {m.integrations.map((it) => {
          const listing = `${it.listing.title}\n\n${it.listing.short}`;
          return (
            <div key={it.name} className="card card-hover mkt-card">
              <div className="mkt-head">
                <h3>{it.name}</h3>
                <span className={`badge ${badgeClassFor(it.fit)}`}>{it.fit} fit</span>
              </div>
              <div style={{ marginBottom: 12 }}>
                <span className="chip">{it.category}</span>
              </div>
              <div className="subhead" style={{ marginTop: 0 }}>
                Store listing (ready to paste)
              </div>
              <div className="mkt-listing">
                <b>{it.listing.title}</b>
                <p>{it.listing.short}</p>
                <CopyButton text={listing} label="Copy listing" />
              </div>
              <div className="subhead">Setup guide</div>
              <ol className="guide-list">
                {it.guide.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ol>
              <div className="mkt-note">{it.note}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}