import React from 'react';
import Image from 'next/image';

const EngagementsHero = () => {
  // Asset from the provided list
  const backgroundImage = "/engagements/hero.jpg";

  return (
    <section 
      className="relative w-full h-[500px] flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark semi-transparent overlay */}
      <div 
        className="absolute inset-0 bg-black/40 z-10" 
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="container relative z-20 text-center px-[15px]">
        <div className="max-w-[1170px] mx-auto">
          <h1 
            className="text-white font-bold leading-tight mb-2 tracking-[0.05em] uppercase"
            style={{ 
              fontSize: '32px',
              fontFamily: 'Montserrat, sans-serif'
            }}
          >
            NOTRE PHILOSOPHIE
          </h1>
          
          <div className="w-[80px] h-[3px] bg-white mx-auto my-[25px]" aria-hidden="true" />

          <p 
            className="text-white font-medium italic"
            style={{ 
              fontSize: '22px',
              fontFamily: 'Montserrat, sans-serif',
              lineHeight: '1.4'
            }}
          >
            Une entreprise engagée pour défendre ses valeurs
          </p>
        </div>
      </div>
    </section>
  );
};

export default EngagementsHero;