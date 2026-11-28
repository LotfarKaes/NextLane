import Link from "next/link";
import { ThemePreviewToggle } from "@/components/dev/ThemePreviewToggle";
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
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow">Step 2 · Design tokens</span>
          <ThemePreviewToggle />
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl tracking-tight">
            <span className="grad-text">Where to find</span> customers —{" "}
            {siteConfig.name}
          </h1>
          <p className="max-w-2xl text-[1.05rem]">
            Colors, radii, and shadows now match the legacy{" "}
            <code className="text-fg">styles.css</code>. Use Tailwind utilities like{" "}
            <code className="text-accent-text">bg-card</code> and{" "}
            <code className="text-accent-text">text-fg-secondary</code>.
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

        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/api/health"
            className="inline-flex rounded-md bg-accent px-4 py-2 font-medium text-on-accent no-underline hover:bg-accent-strong"
          >
            API health
          </Link>
          <span className="inline-flex rounded-md border border-border bg-card-2 px-4 py-2 font-medium text-fg-secondary">
            Token map → <code className="ml-1 text-accent-text">docs/DESIGN_TOKENS.md</code>
          </span>
        </div>

        <p className="text-sm text-muted">
          Commit Step 2, push, then say <strong className="text-fg">Step 3</strong> for
          header, footer, and saved theme toggle.
        </p>
      </div>
    </main>
  );
}