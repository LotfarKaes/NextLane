import type { ReactNode } from "react";

export function ScreenHead({
  kicker,
  title,
  lede,
  actions,
}: {
  kicker?: string;
  title: string;
  lede?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="screen-head">
      <div className="screen-head-row">
        <div>
          {kicker ? <span className="kicker">{kicker}</span> : null}
          <h2>{title}</h2>
          {lede ? <p className="lede">{lede}</p> : null}
        </div>
        {actions ? <div className="screen-head-actions">{actions}</div> : null}
      </div>
    </div>
  );
}