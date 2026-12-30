import ProofStrip from "@/components/conversion/ProofStrip";
import ServicesSection from "@/components/conversion/ServicesSection";
import AssembleBuild from "@/components/signature/AssembleBuild";
import JourneyRoad from "@/components/signature/JourneyRoad";
import AboutManifestoSection from "@/components/sections/AboutManifestoSection";
import AiVideoSection from "@/components/sections/AiVideoSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import ShopBand from "@/components/conversion/ShopBand";

const WA = "https://wa.me/8801784188687?text=Hi+Saad%2C+I+saw+your+portfolio.+I+need+";
const BUILD_LINKS = {
  site: `${WA}a+business+website.`,
  store: `${WA}an+online+store.`,
  app: `${WA}a+web+app.`,
  speed: `${WA}a+speed+fix+for+my+site.`,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <ServicesSection />
      <AssembleBuild links={BUILD_LINKS} />
      <SelectedWorkSection />
      <AiVideoSection />
      <ShopBand />
      <JourneyRoad />
      <ProcessSection />
      <AboutManifestoSection />
      <CapabilitiesSection />
      <ContactCtaSection />
    </>
  );
}
