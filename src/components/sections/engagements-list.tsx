import React from 'react';
import Image from 'next/image';

const engagementsData = [
  {
    title: "SENS DU CLIENT",
    description: "Mettre le service au client au cœur de l’entreprise, c’est avoir le souci de le servir et d’être à l’écoute de ses besoins. La satisfaction du client est l’objectif premier, chaque client doit être unique.",
    icon: "/engagements/ev201.png"
  },
  {
    title: "INNOVATIONS",
    description: "Nous associons étroitement nos fournisseurs et nos prestataires aux défis technologiques de l’avenir dans une optique de compétitivité et d’évolution. Etre précurseur ne peut être qu’un atout.",
    icon: "/engagements/ev202.png"
  },
  {
    title: "PROXIMITÉ",
    description: "Un opérateur Made In Lyon. Une influence locale et un réseau national qui centralise le service pour être toujours plus proche de vous.",
    icon: "/engagements/ev203.png"
  },
  {
    title: "ENGAGEMENT",
    description: "Viser l’excellence et la performance, s'engagé à déployer un esprit collectif de conquête, à permettre à chacun de développer son potentiel dans l’entreprise et à faire que les gens soient fiers de travailler chez et avec T-LINK.",
    icon: "/engagements/ev204.png"
  }
];

const EngagementsList = () => {
  return (
    <section className="w-full border-t border-[#eeeeee]">
      {/* Title Section */}
      <div className="w-full bg-white py-[100px] border-b border-[#eeeeee]">
        <div className="container mx-auto px-[15px] max-w-[1170px]">
          <h2 className="text-[#333333] text-[32px] font-bold uppercase text-center tracking-[0.05em] mb-0">
            NOS ENGAGEMENTS
          </h2>
        </div>
      </div>

      {/* Alternating List Section */}
      <div className="w-full">
        {engagementsData.map((item, index) => (
          <div 
            key={item.title} 
            className={`w-full py-[80px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#f7f7f7]'}`}
          >
            <div className="container mx-auto px-[15px] max-w-[1170px]">
              <div className="flex flex-col md:flex-row items-center justify-between gap-[30px]">
                {/* Content Side */}
                <div className="w-full md:flex-[0_0_70%] md:max-w-[70%]">
                  <h3 className="text-[#333333] text-[24px] font-semibold uppercase mb-[1rem] tracking-[0.02em]">
                    {item.title}
                  </h3>
                  <p className="text-[#4a4a4a] text-[15px] leading-[1.6] font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Icon Side */}
                <div className="w-full md:flex-[0_0_30%] flex justify-center items-center">
                  <div className="relative w-[180px] h-[180px] flex items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={180}
                      height={180}
                      className="object-contain"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quote Section */}
      <div className="w-full py-[60px] bg-white">
        <div className="container mx-auto px-[15px] max-w-[1170px]">
          <div className="max-w-[900px] mx-auto text-center">
            <blockquote className="text-[#008cb4] text-[22px] font-medium italic mb-[1rem]">
              &quot; Quand souffle le vent du changement, certains construisent des murs, d’autres des moulins &quot;
            </blockquote>
            <cite className="not-italic block text-[#666666] text-[12px] font-semibold">
              Proverbe chinois.
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementsList;