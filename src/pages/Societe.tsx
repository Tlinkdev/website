import React from 'react';
import { Layout } from "@/components/layout/Layout";
import HeroSociete from "@/components/sections/hero-societe";
import AdnSociete from "@/components/sections/adn-societe";
import OrganisationSociete from "@/components/sections/organisation-societe";
import AgregateurReseaux from "@/components/sections/agregateur-reseaux";

export const Societe = () => {
  return (
    <Layout>
      <HeroSociete />
      <AdnSociete />
      <OrganisationSociete />
      <div className="bg-white">
        <AgregateurReseaux />
      </div>
    </Layout>
  );
};

export default Societe;