import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { OutreachPlatformIcon, outreachPlatformLabel } from "@/components/dashboard/ui/OutreachPlatformIcon";
import { outreachFitScore, resolveOutreachPlatform, resolveOutreachRole } from "@/lib/outreachProspect";
import type { OutreachProspect } from "@/types/dashboard-modules";

export function OutreachPartnerCard({ prospect, rank }: { prospect: OutreachProspect; rank: number }) {
  const platform = resolveOutreachPlatform(prospect);
  const role = resolveOutreachRole(prospect);
  const fit = outreachFitScore(prospect);

  return (
    <article className={`outreach-partner-card outreach-partner-card--${platform}`} data-platform={platform}>
      <header className="outreach-partner-head">
        <div className="outreach-partner-brand">
          <span className="outreach-partner-icon-wrap">
            <OutreachPlatformIcon platform={platform} size={26} />
          </span>
          <div>
            <span className="outreach-partner-platform">{outreachPlatformLabel(platform)}</span>
            <span className="outreach-partner-rank">#{rank} match</span>
          </div>
        </div>
        <span className="outreach-partner-fit">
          <b>{fit}</b>
          <span>/100</span>
        </span>
      </header>

      <h3 className="outreach-partner-name">{prospect.name}</h3>
      {prospect.handle ? <div className="outreach-partner-handle">{prospect.handle}</div> : null}

      <div className="outreach-partner-meta">
        <span className="badge badge-accent">{role}</span>
        <span className="chip chip-xs">{prospect.audience}</span>
      </div>

      <p className="outreach-partner-why">{prospect.why}</p>

      <div className="copy-block outreach-partner-opener">
        {prospect.start}
        <CopyButton text={prospect.start} label="Copy opener" />
      </div>
    </article>
  );
}