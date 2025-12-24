import React from 'react';
import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import ExpertiseIcons from "@/components/sections/expertise-icons";
import RegionalPresence from "@/components/sections/regional-presence";
import StrengthsGrid from "@/components/sections/strengths-grid";
import Footer from "@/components/sections/footer";

const Societe = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ExpertiseIcons />
        <RegionalPresence />
        <StrengthsGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Societe;