"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { pricingSection } from "@/config/marketing";
import type { PricingPlan } from "@/config/marketing";
import { demoDataToPricingPlans } from "@/data/selectors";
import { SectionHead } from "@/components/marketing/SectionHead";

function PlanCard({ plan, yearly }: { plan: PricingPlan; yearly: boolean }) {
  const price = yearly ? plan.yearly : plan.monthly;
  const btnClass =
    plan.ctaVariant === "primary"
      ? "btn btn-primary btn-block"
      : "btn btn-ghost btn-block border border-border-strong";

  return (
    <div className={`price-card ${plan.highlight ? "highlight" : ""}`}>
      {plan.flag ? <span className="price-flag">{plan.flag}</span> : null}
      <div className="price-name">{plan.name}</div>
      <div className="price-amount">
        <sup>$</sup>
        {price}
      </div>
      <div className="price-per">
        {yearly ? "per month, billed yearly" : "per month, billed monthly"}
      </div>
      <div className="price-tagline">{plan.tagline}</div>
      <ul className="price-feats">
        {plan.features.map((f) => (
          <li key={f}>
            <CheckIcon size={15} className="text-green" />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/dashboard" className={`${btnClass} no-underline hover:no-underline`}>
        {plan.cta}
      </Link>
    </div>
  );
}

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const plans = demoDataToPricingPlans();

  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <SectionHead
          eyebrow={pricingSection.eyebrow}
          title={pricingSection.title}
          description={pricingSection.description}
        />

        <div className="bill-toggle">
          <span>Monthly</span>
          <button
            type="button"
            className={`switch ${yearly ? "on" : ""}`}
            aria-label="Toggle yearly billing"
            aria-pressed={yearly}
            onClick={() => setYearly((y) => !y)}
          />
          <span>Yearly</span>
          <span className="badge save-badge">Save 20%</span>
        </div>

        <div className="price-grid">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} yearly={yearly} />
          ))}
        </div>

        <p className="price-note">{pricingSection.note}</p>
      </div>
    </section>
  );
}