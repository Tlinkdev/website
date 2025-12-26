import React, { Suspense, lazy } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import Hero from "@/components/sections/hero";
import AboutDedicated from "@/components/sections/about-dedicated";
import SolutionsOverview from "@/components/sections/solutions-overview";

// Lazy load sections further down the fold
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
      <SEO 
        title="Accueil" 
        description="Opérateur télécom B2B spécialisé dans les solutions de communication d'entreprise. Fibre optique, VoIP, Standard téléphonique hébergé et solutions de communication unifiée."
      />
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
