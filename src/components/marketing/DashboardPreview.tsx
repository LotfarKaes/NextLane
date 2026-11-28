/** Decorative dashboard mock (pure CSS), from legacy landing. */
export function DashboardPreview() {
  return (
    <div className="preview" aria-hidden>
      <div className="preview-top">
        <span className="preview-dot" />
        <span className="preview-dot" />
        <span className="preview-dot" />
        <span className="preview-badge">Demo mode: data is simulated</span>
      </div>
      <div className="preview-body">
        <div className="preview-side">
          <span className="on" />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="preview-main">
          <div className="preview-kpis">
            <div className="preview-kpi">
              <b>780</b>
              <span>Visitors</span>
            </div>
            <div className="preview-kpi">
              <b>44</b>
              <span>Signups</span>
            </div>
            <div className="preview-kpi">
              <b>5.6%</b>
              <span>Conversion</span>
            </div>
          </div>
          <div className="preview-chart">
            <div className="pc-title">Signups per week</div>
            <div className="pc-bars">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="preview-rows">
            <div className="preview-row">
              <span className="pr-name">Bottom-funnel SEO</span>
              <span className="pr-bar">
                <span style={{ width: "92%" }} />
              </span>
              <span className="pr-num">92</span>
            </div>
            <div className="preview-row">
              <span className="pr-name">Directories</span>
              <span className="pr-bar">
                <span style={{ width: "85%" }} />
              </span>
              <span className="pr-num">85</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}