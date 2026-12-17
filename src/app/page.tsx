import AboutManifestoSection from "@/components/sections/AboutManifestoSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutManifestoSection />
      <SelectedWorkSection />
      <ProcessSection />
      <CapabilitiesSection />
      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}
