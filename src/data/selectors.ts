import { getDemoData } from "@/data/loadDemoData";
import type { PricingPlan } from "@/config/marketing";

/** Map JSON pricing rows to landing UI shape (Step 6 components). */
export function demoDataToPricingPlans(): PricingPlan[] {
  return getDemoData().pricing.map((plan) => ({
    id: plan.id,
    name: plan.name,
    monthly: plan.monthly,
    yearly: plan.yearly,
    tagline: plan.tagline,
    features: plan.features,
    cta: plan.cta,
    ctaVariant: plan.highlight ? "primary" : "ghost",
    highlight: plan.highlight,
    flag: plan.highlight ? "Most popular" : undefined,
  }));
}

export function demoFaqItems() {
  return getDemoData().faq;
}