import React from 'react';
import Image from 'next/image';

const HeroSociete = () => {
  return (
    <section className="relative w-full bg-[#0088cc] text-white pt-[140px] pb-[80px] md:pt-[180px] md:pb-[100px] overflow-hidden">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        <div className="flex flex-col items-center text-center">
          {/* Main Title */}
          <h1 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.2] mb-[30px] uppercase tracking-[-0.5px]">
            UNE AUTRE IDÉE DU TELECOM
          </h1>

          {/* Descriptive Content */}
          <div className="max-w-[850px] mx-auto">
            <p className="font-body text-[15px] leading-[1.6] mb-[20px] font-normal opacity-90">
              T-LINK met un point d’honneur à conserver cette identité d’opérateur télécom de proximité dédié au monde professionnel qui met le client au centre de la relation.
            </p>
            <p className="font-body text-[15px] leading-[1.6] mb-0 font-normal opacity-90">
              Flexible, novatrice et à l’écoute, T-LINK prend en considération la voix de ses intervenants et clients pour aller vers de nouveaux concepts, plus de services et ainsi accompagner les entreprises dans la transformation digitale de leur téléphonie.
            </p>
          </div>
        </div>
      </div>
      
      {/* Visual separation elements if needed, matches original layout structure */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white opacity-10"></div>
    </section>
  );
};

export default HeroSociete;