import React from 'react';
import { Rocket, Settings, Handshake, RefreshCcw } from 'lucide-react';

/**
 * StrengthsGrid component for the "Nos forces" section.
 * Replicated with pixel-perfect accuracy following the provided design system.
 */
const StrengthsGrid: React.FC = () => {
  const strengths = [
    {
      icon: <Rocket className="w-6 h-6 text-[#0088cc]" />,
      title: "Une agilité inouïe",
      description: "Nous faisons preuve de flexibilité et de réactivité dans l'accompagnement et la conduite des projets. Nous tissons avec nos clients et partenaires une relation de proximité qui nous permet de répondre de façon personnalisée à leurs besoins."
    },
    {
      icon: <Settings className="w-6 h-6 text-[#0088cc]" />,
      title: "Une expertise unique",
      description: "Nous nous démarquons par notre savoir-faire technique et offrons un service de qualité, robuste et intelligent. Grâce à notre maitrise technologique, nous nous adaptons proactivement aux innovations et mutations du secteur."
    },
    {
      icon: <Handshake className="w-6 h-6 text-[#0088cc]" />,
      title: "Un engagement permanent",
      description: "Nous oeuvrons collectivement à la satisfaction de nos clients en mettant à profit notre sens des responsabilités. Nous sommes tous impliqués et engagés pour la réussite de l'ensemble de nos projets."
    },
    {
      icon: <RefreshCcw className="w-6 h-6 text-[#0088cc]" />,
      title: "Une solidité durable",
      description: "Nous bénéficions d'une stabilité financière et structurelle qui nous permet d'établir des partenariats solides et durables fondés sur la confiance."
    }
  ];

  return (
    <section className="bg-[#0088cc] section-padding text-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-white text-[36px] font-bold uppercase tracking-[0.05em] mb-4">
            Nos forces
          </h2>
          <div className="divider-white mb-10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[30px] gap-y-[60px]">
          {strengths.map((strength, index) => (
            <div key={index} className="flex items-start gap-6">
              {/* Icon Container */}
              <div className="flex-shrink-0">
                <div className="w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                  {strength.icon}
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-grow">
                <h3 className="text-[24px] font-semibold text-white uppercase tracking-[0.05em] mb-3 leading-tight">
                  {strength.title}
                </h3>
                <p className="text-[16px] leading-[1.6] opacity-90 font-normal">
                  {strength.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .section-padding {
          padding-top: 80px;
          padding-bottom: 80px;
        }
        .divider-white {
          width: 40px;
          height: 3px;
          background-color: #ffffff;
          margin: 20px auto;
        }
        .container {
          width: 100%;
          max-width: 1170px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 15px;
          padding-right: 15px;
        }
      `}</style>
    </section>
  );
};

export default StrengthsGrid;