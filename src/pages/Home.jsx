import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import ClientLogos from "../components/home/ClientLogos";
import ServiceStack from "../components/home/ServiceStack";
import VelocityBand from "../components/home/VelocityBand";
import ProjectsRail from "../components/home/ProjectsRail";
import CatalogueFeature from "../components/home/CatalogueFeature";
import IndustriesSection from "../components/home/IndustriesSection";
import WhyUs from "../components/home/WhyUs";
import Insights from "../components/home/Insights";
import CtaBand from "../components/sections/CtaBand";
import ContactSection from "../components/sections/ContactSection";
import FootprintMap from "../components/sections/FootprintMap";
import Eyebrow from "../components/ui/Eyebrow";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("");
  return (
    <>
      <Hero />
      <Intro />
      <ClientLogos />
      <ServiceStack />
      <VelocityBand />
      <ProjectsRail />
      <section className="sec bg-ink text-white" id="footprint">
        <div className="wrap">
          <FootprintMap
            intro={
              <>
                <Eyebrow tone="dark">Project footprint</Eyebrow>
                <SplitText className="h-m mt-[22px]">Where we have delivered.</SplitText>
                <Reveal as="p" className="muted-d mt-[18px] max-w-[38ch]">Hover a site to see the work. Select one to open the full project.</Reveal>
              </>
            }
          />
        </div>
      </section>
      <CatalogueFeature />
      <IndustriesSection />
      <WhyUs />
      <Insights />
      <CtaBand />
      <ContactSection />
    </>
  );
}
