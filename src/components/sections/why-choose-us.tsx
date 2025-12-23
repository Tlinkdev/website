import React from 'react';

const WhyChooseUs = () => {
  const points = [
    {
      id: 1,
      title: "ACCUEIL :",
      content: "Les formations T-link c’est, six places disponibles par cessions et cela chaque semaines, L’assurance d’un cursus de formation en moins de cinq journées avec possibilité d’ajustement sur mesure."
    },
    {
      id: 2,
      title: "ACCOMPAGNEMENT :",
      content: "Un accompagnement sur mesure with des supports de cours théoriques et des mise en situations with des manipulation matériel pratique. Un accompagnement sur mesure qui à pour résultat de devenir technicien d’installation télécom."
    },
    {
      id: 3,
      title: "EXPERTISE :",
      content: "Une expertise de plus de 15 ans dans la technique télécom à la disposition de votre formation."
    },
    {
      id: 4,
      title: "EVALUATION :",
      content: "Une évaluation de positionnement, un suivi quotidien et une évaluation à deux facteurs des acquis techniques théoriques et pratiques."
    },
    {
      id: 5,
      title: "AMELIORATION :",
      content: "Une recherche constante d’amélioration nous permet de rester à la pointe de la formation technique with une prévision de plus de 60% de retour à l’emploi with CDI et une prévision de 80 % de taux de réussite. Un taux de remplissage des cessions prévu à 80%."
    }
  ];

  return (
    <section className="py-[80px] bg-white">
      <div className="max-w-[1170px] mx-auto px-[15px]">
        <div className="flex flex-col lg:flex-row gap-[30px] items-start">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-[32px] font-bold text-[#333333] mb-8 leading-tight uppercase tracking-tight">
              POURQUOI CHOISIR LA FORMATION T-LINK NETWORK OPERAEUR ?
            </h2>
            
            <div className="space-y-6">
              {points.map((point) => (
                <div key={point.id} className="flex flex-col">
                  <h3 className="text-[14px] font-bold text-[#007abf] uppercase mb-1">
                    {point.id} {point.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#666666] m-0">
                    {point.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Side */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] h-full self-stretch rounded-lg overflow-hidden group">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo3-10.jpeg"
              alt="Professional meeting room"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Dark moody overlay for visual consistency with screenshot */}
            <div className="absolute inset-0 bg-black/20 mix-blend-multiply transition-opacity duration-300 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
