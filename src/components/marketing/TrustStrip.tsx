import { CheckIcon } from "@/components/icons/CheckIcon";
import { trustStripItems } from "@/config/marketing";

export function TrustStrip() {
  return (
    <section className="strip" aria-label="Product highlights">
      <div className="wrap strip-inner">
        {trustStripItems.map((item) => (
          <span key={item}>
            <CheckIcon />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}