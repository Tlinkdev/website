import React from 'react';
import Image from 'next/image';

interface ValeurItem {
  title: string;
  description: string;
  icon: string;
}

const valeurs: ValeurItem[] = [
  {
    title: "LA CONSIDÉRATION",
    description: "C’est un pilier fondateur de notre approche relationnelle, tant commerciale que technique, respectueux des personnes qui nous entourent nous pensons que chaque collaborateur à la possibilité d’être acteur de progrès et de changement.",
    icon: "/engagements/ev205.png"
  },
  {
    title: "L’OUVERTURE",
    description: "Parce que c’est incontournable pour progresser, pour grandir, nous sommes ouverts à la créativité, à l’initiative, aux jeunes talents, à la diversité des parcours, accepter et mettre en évidence tout ce qui en découle d’innovation et d’adaptabilité.",
    icon: "/engagements/ev206.png"
  },
  {
    title: "LA SIMPLICITÉ",
    description: "Une organisation accessible et moins complexe, au bénéfice de la fluidité et de la transparence des échanges.",
    icon: "/engagements/ev207.png"
  },
  {
    title: "LA TRANSPARENCE",
    description: "La sincérité et la lisibilité sont des prérequis pour une relation de confiance. Nous sommes transparents dans la conduite et dans le suivi de nos actions auprès de nos clients, mais aussi de nos collaborateurs.",
    icon: "/engagements/ev208.png"
  }
];

const ValeurRow = ({ item, index }: { item: ValeurItem; index: number }) => {
  const isEven = index % 2 === 0;
  const bgColor = isEven ? 'bg-white' : 'bg-[#f7f7f7]';

  return (
    <div className={`w-full ${bgColor}`}>
      <div className="max-w-[1170px] mx-auto px-[15px]">
        <div className="flex flex-col md:flex-row items-center justify-between py-[60px] md:py-[80px]">
          <div className="w-full md:w-[70%] pr-0 md:pr-[30px] text-center md:text-left">
            <h3 className="font-['Montserrat'] text-[24px] font-semibold text-[#333333] uppercase mb-4 leading-tight tracking-[0.05em]">
              {item.title}
            </h3>
            <p className="font-['Montserrat'] text-[15px] font-normal text-[#4a4a4a] leading-[1.6]">
              {item.description}
            </p>
          </div>
          <div className="w-full md:w-[30%] flex justify-center items-center mt-10 md:mt-0">
            <div className="relative w-[180px] h-auto flex items-center justify-center">
              <Image
                src={item.icon}
                alt={item.title}
                width={180}
                height={180}
                className="object-contain"
                priority={index < 2}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ValeursList = () => {
  return (
    <section className="font-['Montserrat']">
      {/* Section Header */}
      <div className="bg-white pt-[100px] pb-[60px]">
        <div className="max-w-[1170px] mx-auto px-[15px]">
          <h2 className="text-[32px] font-bold text-[#333333] uppercase text-center tracking-[0.05em] mb-0">
            NOS VALEURS
          </h2>
        </div>
      </div>

      {/* Values Grid/Rows */}
      <div>
        {valeurs.map((valeur, index) => (
          <ValeurRow key={valeur.title} item={valeur} index={index} />
        ))}
      </div>

      {/* Quote Section */}
      <div className="bg-white py-[60px] md:py-[80px]">
        <div className="max-w-[1170px] mx-auto px-[15px] text-center">
          <p className="text-[#008cb4] text-[22px] font-medium italic leading-[1.4] max-w-[900px] mx-auto">
            &quot; Aucun d’entre nous n’est aussi intelligent que l’ensemble d’entre nous. &quot;
          </p>
          <h6 className="mt-4 text-[#666666] text-[12px] font-semibold uppercase tracking-wider">
            Kenneth Blanchard
          </h6>
        </div>
      </div>
    </section>
  );
};

export default ValeursList;