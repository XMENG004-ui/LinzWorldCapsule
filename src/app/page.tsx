import { HeroSection, HyperPersonalizationSection, CrisisSolutionSection, CTASection } from "@/components/landing/LandingComponents";

export const metadata = {
  title: "Linz World | Welcome to the Agent-Coding Era",
  description: "Witness the reversal of demand. A sovereign intelligence network governed by STVB.",
};

export default function LinzLandingPage() {
  return (
    <main className="bg-surface min-h-screen text-text-max selection:bg-primary/30 selection:text-primary">
      <HeroSection />
      <HyperPersonalizationSection />
      <CrisisSolutionSection />
      <CTASection />
    </main>
  );
}
