import React, { Suspense, lazy } from "react";
import { Layout } from "@/components/layout/Layout";
import Hero from "@/components/sections/hero";

// Lazy load sections below the fold for better performance
const AboutDedicated = lazy(() => import("@/components/sections/about-dedicated"));
const SolutionsOverview = lazy(() => import("@/components/sections/solutions-overview"));
const TechnicalExpertise = lazy(() => import("@/components/sections/technical-expertise"));
const CustomizableOffers = lazy(() => import("@/components/sections/customizable-offers"));
const ServicesCarousel = lazy(() => import("@/components/sections/services-carousel"));
const ManagementIdentity = lazy(() => import("@/components/sections/management-identity"));
const InternetEvolution = lazy(() => import("@/components/sections/internet-evolution"));
const TrustLogos = lazy(() => import("@/components/sections/trust-logos"));
const BlueCtaInfrastructure = lazy(() => import("@/components/sections/blue-cta-infrastructure"));

const SectionFallback = () => <div className="min-h-[200px] bg-[#0f172a]/5 animate-pulse" />;

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <AboutDedicated />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <SolutionsOverview />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TechnicalExpertise />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CustomizableOffers />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ServicesCarousel />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ManagementIdentity />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <InternetEvolution />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TrustLogos />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <BlueCtaInfrastructure />
      </Suspense>
    </Layout>
  );
};

export default Index;
