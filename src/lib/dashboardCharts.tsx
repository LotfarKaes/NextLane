export function BarChart({ labels, values }: { labels: string[]; values: number[] }) {
  if (!values.length) return <div className="empty">No data yet</div>;

  const w = 440;
  const h = 200;
  const pad = 34;
  const gap = 10;
  const max = Math.max(...values) || 1;
  const bw = (w - pad * 2 - gap * (values.length - 1)) / values.length;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Signups per week">
      {values.map((v, i) => {
        const bh = Math.max(4, (v / max) * (h - 60));
        const x = pad + i * (bw + gap);
        const y = h - 30 - bh;
        return (
          <g key={labels[i] ?? i}>
            <rect
              x={x}
              y={y}
              width={bw}
              height={bh}
              rx={5}
              fill="var(--accent)"
              opacity={0.55 + 0.45 * (v / max)}
            />
            <text x={x + bw / 2} y={y - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--text-2)">
              {v}
            </text>
            <text x={x + bw / 2} y={h - 12} textAnchor="middle" fontSize={10} fill="var(--muted)">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function LineChart({ labels, values }: { labels: string[]; values: number[] }) {
  if (values.length < 2) return <div className="empty">Need 2+ weeks of data</div>;

  const w = 440;
  const h = 200;
  const padX = 34;
  const padTop = 20;
  const max = Math.max(...values) || 1;
  const min = Math.min(...values);
  const span = max - min || 1;

  const pts = values.map((v, i) => {
    const x = padX + (i * (w - padX * 2)) / (values.length - 1);
    const y = padTop + (1 - (v - min) / span) * (h - 60);
    return { x, y, v, label: labels[i] };
  });

  const poly = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area =
    poly +
    ` ${pts[pts.length - 1].x},${h - 30} ${pts[0].x},${h - 30}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Visitors per week">
      <polygon points={area} fill="var(--accent)" opacity={0.12} />
      <polyline
        points={poly}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r={4} fill="var(--accent)" />
          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--text-2)">
            {p.v}
          </text>
          <text x={p.x} y={h - 12} textAnchor="middle" fontSize={10} fill="var(--muted)">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}