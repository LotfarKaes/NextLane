type SectionHeadProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHead({ eyebrow, title, description }: SectionHeadProps) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}