import type { ChannelOpportunityRank } from "@/types/demo";

export function ChannelOpportunityRanking({
  productName,
  items,
}: {
  productName: string;
  items: ChannelOpportunityRank[];
}) {
  const sorted = [...items].sort((a, b) => b.fit - a.fit);

  return (
    <section className="channel-opp-ranking">
      <div className="channel-opp-ranking-head">
        <h3 className="channel-opp-ranking-title">Distribution opportunity ranking</h3>
        <p className="channel-opp-ranking-sub">Illustrative AI assessment for {productName}</p>
      </div>
      <ol className="channel-opp-ranking-list">
        {sorted.map((item, index) => (
          <li key={item.name} className="channel-opp-row">
            <span className="channel-opp-num" aria-hidden>
              {index + 1}
            </span>
            <div className="channel-opp-body">
              <div className="channel-opp-headline">
                <b>{item.name}</b>
                <span className="channel-opp-score">
                  <b>{item.fit}</b>
                  <span>/100</span>
                </span>
              </div>
              <div className="channel-opp-bar" role="presentation">
                <div className="channel-opp-bar-fill" style={{ width: `${item.fit}%` }} />
              </div>
              <p className="channel-opp-summary">{item.summary}</p>
              <div className="channel-opp-chips">
                <span className="chip chip-xs">{item.effortLabel}</span>
                <span className="chip chip-xs">{item.costLabel}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}