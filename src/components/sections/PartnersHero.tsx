import React from 'react';

const PartnersHero = () => {
  return (
    <section className="bg-white pt-[120px] pb-[40px] px-4 md:px-0">
      <div className="container mx-auto max-w-[1170px]">
        {/* Main Title Section */}
        <div className="mb-8">
          <h1 
            className="font-display font-bold text-center uppercase text-[#444444] mb-8"
            style={{ 
              fontSize: '48px', 
              lineHeight: '1.2',
              letterSpacing: 'normal'
            }}
          >
            UN PARTENARIAT FORT -<br className="hidden md:block" /> SOLIDE
          </h1>
        </div>

        {/* Sub-headline Section */}
        <div className="mb-6 max-w-[900px] mx-auto">
          <h4 
            className="font-display font-semibold text-center uppercase text-[#444444] leading-tight tracking-[1px]"
            style={{ 
              fontSize: '18px',
              marginBottom: '1.5rem'
            }}
          >
            LA QUALITÉ ET L’INNOVATION ENTOURÉ DES MEILLEURS ACTEURS SPÉCIALISÉS DU MARCHÉ
          </h4>
        </div>

        {/* Description Paragraph */}
        <div className="mb-8 max-w-[800px] mx-auto text-center">
          <p 
            className="font-body text-[#777777] leading-[1.6]"
            style={{ 
              fontSize: '15px'
            }}
          >
            Nos partenaires ont été choisis avec une très grande exigence et ce dans un souci de qualité. 
            Ces fournisseurs nous ont permis d’arriver à une qualité de réseau et de service optimale.
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="flex justify-center mt-8">
          <div 
            className="bg-[#0088cc]"
            style={{ 
              width: '40px', 
              height: '3px' 
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default PartnersHero;