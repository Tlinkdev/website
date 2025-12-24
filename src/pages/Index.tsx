import { Layout } from "@/components/layout/Layout";
import Hero from "@/components/sections/hero";
import AboutDedicated from "@/components/sections/about-dedicated";
import SolutionsOverview from "@/components/sections/solutions-overview";
import TechnicalExpertise from "@/components/sections/technical-expertise";
import CustomizableOffers from "@/components/sections/customizable-offers";
import ServicesCarousel from "@/components/sections/services-carousel";
import ManagementIdentity from "@/components/sections/management-identity";
import InternetEvolution from "@/components/sections/internet-evolution";
import TrustLogos from "@/components/sections/trust-logos";
import BlueCtaInfrastructure from "@/components/sections/blue-cta-infrastructure";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const Index = () => {
  return (
    <Layout>
      <ScrollReveal>
        <Hero />
      </ScrollReveal>
      <ScrollReveal delay={0.3}>
        <AboutDedicated />
      </ScrollReveal>
      <ScrollReveal>
        <SolutionsOverview />
      </ScrollReveal>
      <ScrollReveal>
        <TechnicalExpertise />
      </ScrollReveal>
      <ScrollReveal>
        <CustomizableOffers />
      </ScrollReveal>
      <ScrollReveal>
        <ServicesCarousel />
      </ScrollReveal>
      <ScrollReveal>
        <ManagementIdentity />
      </ScrollReveal>
      <ScrollReveal>
        <InternetEvolution />
      </ScrollReveal>
      <ScrollReveal>
        <TrustLogos />
      </ScrollReveal>
      <ScrollReveal>
        <BlueCtaInfrastructure />
      </ScrollReveal>
    </Layout>
  );
};

export default Index;
