import { problemSection } from "@/config/marketing";
import { ProblemIcon } from "@/components/marketing/MarketingIcons";
import { SectionHead } from "@/components/marketing/SectionHead";

export function ProblemSection() {
  return (
    <section className="section" id="problem">
      <div className="wrap">
        <SectionHead
          eyebrow={problemSection.eyebrow}
          title={problemSection.title}
          description={problemSection.description}
        />
        <div className="problem-grid">
          {problemSection.cards.map((card) => (
            <div key={card.id} className="card problem-card card-hover">
              <div className="pc-icon">
                <ProblemIcon type={card.icon} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}