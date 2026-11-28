import Link from "next/link";
import { featuresSection } from "@/config/marketing";
import { ModuleIcon } from "@/components/marketing/MarketingIcons";
import { SectionHead } from "@/components/marketing/SectionHead";

export function FeaturesSection() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <SectionHead
          eyebrow={featuresSection.eyebrow}
          title={featuresSection.title}
          description={featuresSection.description}
        />
        <div className="feat-grid">
          {featuresSection.modules.map((mod) => (
            <Link
              key={mod.slug}
              href={`/dashboard/${mod.slug}`}
              className="feat-card card-hover"
            >
              <span className="feat-num">{mod.num}</span>
              <div className="feat-icon">
                <ModuleIcon id={mod.icon} />
              </div>
              <h3>{mod.title}</h3>
              <p>{mod.description}</p>
              <span className="feat-link">{mod.linkLabel}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}