import React from 'react';
import { Rocket, Settings, Handshake, ShieldCheck } from 'lucide-react';

/**
 * NosForcesSection component - A 2x2 grid representing company strengths.
 * Features a blue background, circular icons, and high-contrast white text.
 */
const NosForcesSection = () => {
  const forces = [
    {
      title: "Une agilité inouïe",
      description: "Nous faisons preuve de flexibilité et de réactivité dans l'accompagnement et la conduite des projets. Nous tissons avec nos clients et partenaires une relation de proximité qui nous permet de répondre de façon personnalisée à leurs besoins.",
      icon: <Rocket className="w-6 h-6" />,
    },
    {
      title: "Une expertise unique",
      description: "Nous nous démarquons par notre savoir-faire technique et offrons un service de qualité, robuste et intelligent. Grâce à notre maitrise technologique, nous nous adaptons proactivement aux innovations et mutations du secteur.",
      icon: <Settings className="w-6 h-6" />,
    },
    {
      title: "Un engagement permanent",
      description: "Nous oeuvrons collectivement à la satisfaction de nos clients en mettant à profit notre sens des responsabilités. Nous sommes tous impliqués et engagés pour la réussite de l'ensemble de nos projets.",
      icon: <Handshake className="w-6 h-6" />,
    },
    {
      title: "Une solidité durable",
      description: "Nous bénéficions d'une stabilité financière et structurelle qui nous permet d'établir des partenariats solides et durables fondés sur la confiance.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
  ];

  return (
    <section className="bg-[#0088cc] py-[80px] px-0">
      <div className="container mx-auto max-w-[1170px] px-[15px]">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-[60px]">
          <h2 className="text-[20px] font-bold text-white uppercase tracking-tight mb-[20px] relative pb-[20px] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[40px] after:height-[2px] after:bg-white after:opacity-80">
            Nos forces
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[30px] gap-y-[50px]">
          {forces.map((force, index) => (
            <div key={index} className="flex gap-[25px] text-left">
              {/* Icon Container */}
              <div className="flex-shrink-0">
                <div className="w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center text-[#0088cc]">
                  {force.icon}
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                <h3 className="text-[20px] font-semibold text-white mb-[12px] font-display">
                  {force.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-white/90 font-body m-0">
                  {force.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .font-display {
          font-family: 'Montserrat', sans-serif;
        }
        .font-body {
          font-family: 'Open Sans', sans-serif;
        }
      `}</style>
    </section>
  );
};

export default NosForcesSection;