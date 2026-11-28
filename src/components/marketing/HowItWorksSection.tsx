import { howSection } from "@/config/marketing";
import { SectionHead } from "@/components/marketing/SectionHead";

export function HowItWorksSection() {
  return (
    <section
      className="section border-y border-border bg-card"
      id="how"
    >
      <div className="wrap">
        <SectionHead
          eyebrow={howSection.eyebrow}
          title={howSection.title}
          description={howSection.description}
        />
        <div className="how-grid">
          {howSection.steps.map((step) => (
            <div key={step.title} className="how-step">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}