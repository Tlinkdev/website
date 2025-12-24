import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section 
      className="relative w-full bg-[#0088cc] flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        paddingTop: '160px',
        paddingBottom: '80px',
        minHeight: 'auto',
      }}
    >
      <div className="container px-[15px] max-w-[1170px] mx-auto z-10">
        {/* Main Headline */}
        <h1 
          className="text-white font-bold uppercase leading-[1.2] mb-10"
          style={{
            fontSize: '48px',
            letterSpacing: '0.05em',
            fontFamily: 'Montserrat, sans-serif'
          }}
        >
          UNE AUTRE IDÉE DU TELECOM
        </h1>

        {/* Descriptive Text Container */}
        <div className="max-w-[1000px] mx-auto flex flex-col gap-6">
          <p 
            className="text-white leading-[1.6]"
            style={{
              fontSize: '16px',
              fontFamily: 'Montserrat, sans-serif'
            }}
          >
            T-LINK met un point d’honneur à conserver cette identité d’opérateur télécom de proximité dédié au monde professionnel qui met le client au centre de la relation.
          </p>
          <p 
            className="text-white leading-[1.6]"
            style={{
              fontSize: '16px',
              fontFamily: 'Montserrat, sans-serif'
            }}
          >
            Flexible, novatrice et à l’écoute, T-LINK prend en considération la voix de ses intervenants et clients pour aller vers de nouveaux concepts, plus de services et ainsi accompagner les entreprises dans la transformation digitale de leur téléphonie.
          </p>
        </div>
      </div>

      {/* Responsive adjustments for mobile */}
      <style jsx>{`
        @media (max-width: 768px) {
          section {
            padding-top: 120px !important;
            padding-bottom: 60px !important;
          }
          h1 {
            font-size: 32px !important;
            margin-bottom: 30px !important;
          }
          p {
            font-size: 15px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;