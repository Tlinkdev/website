import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs = () => {
  const points = [
    {
      id: 1,
      title: "ACCUEIL",
      content: "Les formations T-link c’est, six places disponibles par cessions et cela chaque semaines, L’assurance d’un cursus de formation en moins de cinq journées avec possibilité d’ajustement sur mesure."
    },
    {
      id: 2,
      title: "ACCOMPAGNEMENT",
      content: "Un accompagnement sur mesure with des supports de cours théoriques et des mise en situations with des manipulation matériel pratique. Un accompagnement sur mesure qui à pour résultat de devenir technicien d’installation télécom."
    },
    {
      id: 3,
      title: "EXPERTISE",
      content: "Une expertise de plus de 15 ans dans la technique télécom à la disposition de votre formation."
    },
    {
      id: 4,
      title: "EVALUATION",
      content: "Une évaluation de positionnement, un suivi quotidien et une évaluation à deux facteurs des acquis techniques théoriques et pratiques."
    },
    {
      id: 5,
      title: "AMELIORATION",
      content: "Une recherche constante d’amélioration nous permet de rester à la pointe de la formation technique with une prévision de plus de 60% de retour à l’emploi with CDI et une prévision de 80 % de taux de réussite. Un taux de remplissage des cessions prévu à 80%."
    }
  ];

  return (
    <section className="py-12 bg-transparent">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2">
            <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-wider text-tlink-blue uppercase bg-blue-50 rounded-full">
              Pourquoi nous ?
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 leading-tight uppercase tracking-tight">
              POURQUOI CHOISIR LA FORMATION T-LINK NETWORK OPERATEUR ?
            </h2>
            
            <div className="space-y-6">
              {points.map((point) => (
                <div key={point.id} className="group relative pl-10">
                  <div className="absolute left-0 top-0 text-tlink-blue/20 group-hover:text-tlink-blue transition-colors duration-300">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-bold text-tlink-blue uppercase mb-1 tracking-wider">
                    {point.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 m-0">
                    {point.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Side */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] rounded-3xl overflow-hidden group shadow-2xl border-8 border-white">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo3-10.jpeg"
              alt="Professional meeting room"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tlink-blue/30 to-transparent mix-blend-multiply" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

