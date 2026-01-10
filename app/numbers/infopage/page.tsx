import Navigation from "@/components/Navigation";
import NumbersSection from "@/components/poweruser/NumbersSection";

export default function NumbersInfopage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          📊 Apple Numbers - Infopage
        </h1>
        
        <NumbersSection />
      </main>
    </div>
  );
}


