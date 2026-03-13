import { Inter } from "next/font/google";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import InstallationSection from "@/components/sections/InstallationSection";
import CoreMethodsSection from "@/components/sections/CoreMethodsSection";
import PropertiesSection from "@/components/sections/PropertiesSection";
import EasingSection from "@/components/sections/EasingSection";
import TimelineSection from "@/components/sections/TimelineSection";
import ScrollTriggerSection from "@/components/sections/ScrollTriggerSection";
import PluginsSection from "@/components/sections/PluginsSection";
import UtilitiesSection from "@/components/sections/UtilitiesSection";
import CallbacksSection from "@/components/sections/CallbacksSection";
import PatternsSection from "@/components/sections/PatternsSection";
import BestPracticesSection from "@/components/sections/BestPracticesSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import DesignVariantsSection from "@/components/sections/DesignVariantsSection";
import PlaygroundSection from "@/components/sections/PlaygroundSection";
import Footer from "@/components/sections/Footer";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <main className={inter.className}>
      <Navbar />
      <HeroSection />
      <InstallationSection />
      <CoreMethodsSection />
      <PropertiesSection />
      <EasingSection />
      <TimelineSection />
      <ScrollTriggerSection />
      <PluginsSection />
      <UtilitiesSection />
      <CallbacksSection />
      <PatternsSection />
      <BestPracticesSection />
      <ComparisonSection />
      <DesignVariantsSection />
      <PlaygroundSection />
      <Footer />
    </main>
  );
}
