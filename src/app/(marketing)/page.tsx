import { FeaturesSection } from "@/components/marketing/FeaturesSection";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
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
    </main>
  );
}