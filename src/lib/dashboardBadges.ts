export function badgeClassFor(text: string): string {
  const t = String(text || "").toLowerCase();
  if (t === "high" || t === "done" || t === "got customers") return "badge-green";
  if (t === "medium" || t === "replied" || t === "saved") return "badge-amber";
  if (t === "low" || t === "found") return "badge-muted";
  return "badge-accent";
}

export function fillTemplate(tpl: string, vars: Record<string, string | number | undefined>): string {
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m));
}