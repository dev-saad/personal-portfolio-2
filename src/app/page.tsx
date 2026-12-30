import ProofStrip from "@/components/conversion/ProofStrip";
import ServicesSection from "@/components/conversion/ServicesSection";
import AboutManifestoSection from "@/components/sections/AboutManifestoSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <ServicesSection />
      <SelectedWorkSection />
      <ProcessSection />
      <AboutManifestoSection />
      <CapabilitiesSection />
      <ContactCtaSection />
    </>
  );
}
