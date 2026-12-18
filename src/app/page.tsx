import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import VisionIntro from "@/components/VisionIntro";
import ProductGrid from "@/components/ProductGrid";
import PlatformSection from "@/components/PlatformSection";
import SolutionsSection from "@/components/SolutionsSection";
import WhyV1 from "@/components/WhyV1";
import AISection from "@/components/AISection";
import IntegrationsSection from "@/components/IntegrationsSection";
import SecuritySection from "@/components/SecuritySection";
import DeveloperSection from "@/components/DeveloperSection";
import Roadmap from "@/components/Roadmap";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <VisionIntro />
        <ProductGrid />
        <PlatformSection />
        <SolutionsSection />
        <WhyV1 />
        <AISection />
        <IntegrationsSection />
        <SecuritySection />
        <DeveloperSection />
        <Roadmap />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
