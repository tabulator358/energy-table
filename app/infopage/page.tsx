import Navigation from "@/components/Navigation";
import MotivationSection from "@/components/infopage/MotivationSection";
import PhysicsSection from "@/components/infopage/PhysicsSection";
import ConsumptionSection from "@/components/infopage/ConsumptionSection";
import EnergyMixSection from "@/components/infopage/EnergyMixSection";
import PricingSection from "@/components/infopage/PricingSection";
import ConclusionSection from "@/components/infopage/ConclusionSection";

export default function Infopage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          ⚡ Energie Web App - Infopage
        </h1>
        
        <MotivationSection />
        <PhysicsSection />
        <ConsumptionSection />
        <EnergyMixSection />
        <PricingSection />
        <ConclusionSection />
      </main>
    </div>
  );
}

