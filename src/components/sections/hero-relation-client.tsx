import React from 'react';

/**
 * HeroRelationClient Component
 * 
 * Clones the main title section of the "RELATION CLIENT" page including:
 * - Centered H1 "RELATION CLIENT"
 * - Subtitle "LA VOIX DU CLIENT AU CŒUR DE LA DEMARCHE DE T-LINK"
 * - Introductory paragraph
 * - Horizontal blue decorative divider
 */
const HeroRelationClient: React.FC = () => {
  return (
    <section className="bg-white pt-[80px] pb-[40px] px-[15px]">
      <div className="max-w-[1170px] mx-auto">
        {/* Main Section Header */}
        <div className="flex flex-col items-center">
          <h1 className="font-display text-[36px] font-bold text-[#4a4a4a] text-center uppercase tracking-[1px] mb-[30px] leading-tight">
            RELATION CLIENT
          </h1>
          
          <h4 className="font-display text-[14px] font-normal text-[#999999] text-center uppercase tracking-[0.5px] mb-[15px]">
            LA VOIX DU CLIENT AU CŒUR DE LA DEMARCHE DE T-LINK
          </h4>

          {/* Introductory Paragraph */}
          <div className="max-w-[800px] mx-auto mt-[30px]">
            <p className="font-display text-[14px] font-normal text-[#999999] text-center leading-[1.8]">
              Opérateur agile exclusivement dédié aux professionnels, notre métier est de bâtir des solutions adaptées à la taille et aux enjeux de chaque entreprise. Nous adaptons nos réponses à leurs besoins et fournissons des solutions packagées ou sur-mesure, complétées de services haut de gamme à valeur ajoutée.
            </p>
          </div>

          {/* Accent Divider Line */}
          <div className="mt-[40px]">
            <div className="w-[60px] h-[2px] bg-[#0099cc] mx-auto"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroRelationClient;