import Link from "next/link";
import { finalCtaSection } from "@/config/marketing";

export function FinalCtaSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-final">
          <h2>{finalCtaSection.title}</h2>
          <p>{finalCtaSection.description}</p>
          <Link
            href="/dashboard"
            className="btn btn-lg no-underline hover:no-underline"
          >
            {finalCtaSection.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}