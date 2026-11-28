import Link from "next/link";
import { siteConfig } from "@/config/site";

const swatches = [
  { label: "Background", className: "bg-bg border-border" },
  { label: "Card", className: "bg-card border-border" },
  { label: "Accent", className: "bg-accent border-accent text-on-accent" },
  { label: "Accent soft", className: "bg-accent-soft border-border text-accent-text" },
  { label: "Green", className: "bg-green-soft border-border text-green" },
  { label: "Amber", className: "bg-amber-soft border-border text-amber" },
] as const;

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col gap-10 bg-bg py-16">
      <div className="wrap space-y-6">
        <span className="eyebrow">Step 3 · App shell</span>

        <div className="space-y-3">
          <h1 className="text-4xl tracking-tight">
            Shared <span className="grad-text">header &amp; footer</span> —{" "}
            {siteConfig.name}
          </h1>
          <p className="max-w-2xl text-[1.05rem]">
            Theme toggle saves to <code className="text-fg">localStorage</code> under{" "}
            <code className="text-accent-text">ll_theme</code> (same as the legacy site).
            Use the nav theme button or scroll to see the sticky header border.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((item) => (
            <div
              key={item.label}
              className={`rounded-md border p-4 shadow-sm ${item.className}`}
            >
              <span className="text-sm font-semibold">{item.label}</span>
            </div>
          ))}
        </div>

        <input
          type="text"
          placeholder="Sample input — focus ring uses accent"
          className="w-full max-w-md rounded-md border border-border-strong bg-card px-3 py-2 text-fg shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          aria-label="Design token focus demo"
        />

        <label id="how" className="block scroll-mt-24 text-sm text-muted">
          Anchor IDs (#how, #features, …) will get real sections in Steps 4–6.
        </label>

        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/dashboard"
            className="btn btn-primary no-underline hover:no-underline"
          >
            Open Dashboard
          </Link>
          <Link
            href="/api/health"
            className="btn btn-ghost border border-border-strong no-underline hover:no-underline"
          >
            API health
          </Link>
        </div>

        <p className="text-sm text-muted">
          Commit Step 3, push, then say <strong className="text-fg">Step 4</strong> for hero
          and landing top.
        </p>
      </div>
    </main>
  );
}