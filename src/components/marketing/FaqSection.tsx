import { faqSection } from "@/config/marketing";
import { SectionHead } from "@/components/marketing/SectionHead";

export function FaqSection() {
  return (
    <section className="section border-y border-border bg-card" id="faq">
      <div className="wrap">
        <SectionHead
          eyebrow={faqSection.eyebrow}
          title={faqSection.title}
          description=""
        />
        <div className="faq-list">
          {faqSection.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-a">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}