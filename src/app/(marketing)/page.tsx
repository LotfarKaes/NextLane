import { HeroSection } from "@/components/marketing/HeroSection";
import { TrustStrip } from "@/components/marketing/TrustStrip";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-bg">
      <HeroSection />
      <TrustStrip />
    </main>
  );
}