export function FitRing({ score }: { score: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(0, score));
  const filled = (c * clamped) / 100;

  return (
    <div className="fit-ring" title={`Channel fit ${score}/100`}>
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--bg-soft)" strokeWidth="7" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${c}`}
        />
      </svg>
      <div className="fit-val">
        {score}
        <sup>/100</sup>
      </div>
    </div>
  );
}