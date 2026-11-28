import { faqSection } from "@/config/marketing";
import { demoFaqItems } from "@/data/selectors";
import { SectionHead } from "@/components/marketing/SectionHead";

export function FaqSection() {
  const items = demoFaqItems();

  return (
    <section className="section border-y border-border bg-card" id="faq">
      <div className="wrap">
        <SectionHead
          eyebrow={faqSection.eyebrow}
          title={faqSection.title}
          description=""
        />
        <div className="faq-list">
          {items.map((item) => (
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