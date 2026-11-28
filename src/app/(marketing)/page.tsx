import { FaqSection } from "@/components/marketing/FaqSection";
import { FeaturesSection } from "@/components/marketing/FeaturesSection";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { MiniDemoSection } from "@/components/marketing/MiniDemoSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { ProblemSection } from "@/components/marketing/ProblemSection";
import { TrustStrip } from "@/components/marketing/TrustStrip";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-bg">
      <HeroSection />
      <TrustStrip />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <MiniDemoSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}