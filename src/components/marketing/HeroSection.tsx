import Link from "next/link";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { DashboardPreview } from "@/components/marketing/DashboardPreview";
import { heroContent } from "@/config/marketing";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">{heroContent.eyebrow}</span>
          <h1>
            {heroContent.titleLead}{" "}
            <span className="grad-text">{heroContent.titleGradient}</span>{" "}
            {heroContent.titleRest}
          </h1>
          <p className="sub">{heroContent.sub}</p>
          <div className="hero-ctas">
            <Link
              href="/dashboard"
              className="btn btn-primary btn-lg no-underline hover:no-underline"
            >
              Open the demo dashboard
            </Link>
            <Link
              href="/#features"
              className="btn btn-ghost btn-lg border border-border-strong no-underline hover:no-underline"
            >
              See the 9 modules
            </Link>
          </div>
          <div className="hero-meta">
            {heroContent.meta.map((line) => (
              <span key={line}>
                <CheckIcon size={14} />
                {line}
              </span>
            ))}
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}