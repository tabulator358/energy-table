import Navigation from "@/components/Navigation";
import Timeline from "@/components/poweruser/Timeline";
import MotivationSection from "@/components/poweruser/MotivationSection";
import ComputerSelectionSection from "@/components/poweruser/ComputerSelectionSection";
import TypingSection from "@/components/poweruser/TypingSection";
import PrivacySection from "@/components/poweruser/PrivacySection";
import KeyboardShortcutsSection from "@/components/poweruser/KeyboardShortcutsSection";
import DirectoriesSection from "@/components/poweruser/DirectoriesSection";
import CleanComputerSection from "@/components/poweruser/CleanComputerSection";
import RecordingSection from "@/components/poweruser/RecordingSection";
import MailSection from "@/components/poweruser/MailSection";
import BrowserMasterySection from "@/components/poweruser/BrowserMasterySection";
import NumbersLinkSection from "@/components/poweruser/NumbersLinkSection";
import AISection from "@/components/poweruser/AISection";
import AppleEcosystemSection from "@/components/poweruser/AppleEcosystemSection";

export default function PowerUserInfopage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          💻 Power User - Infopage
        </h1>
        
        <Timeline />
        
        <MotivationSection />
        <ComputerSelectionSection />
        <TypingSection />
        <PrivacySection />
        <KeyboardShortcutsSection />
        <DirectoriesSection />
        <CleanComputerSection />
        <RecordingSection />
        <MailSection />
        <BrowserMasterySection />
        <NumbersLinkSection />
        <AISection />
        <AppleEcosystemSection />
      </main>
    </div>
  );
}

