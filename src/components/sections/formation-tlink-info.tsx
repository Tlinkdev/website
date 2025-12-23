import React from 'react';

const FormationTLinkInfo = () => {
  const assets = {
    serverInfrastructure: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo2-9.jpeg",
  };

  const sections = [
    {
      id: 1,
      title: "QUI SOMMES-NOUS ?",
      content: "T-LINK fête ses 5 ans cette année ! Découvrez notre organisme et ses activités.",
    },
    {
      id: 2,
      title: "NOTRE ORGANISME DE FORMATION",
      content: "Découvrez notre catalogue de formations et nos dispositifs d'accompagnement.",
    },
    {
      id: 3,
      title: "FINANCER MA FORMATION",
      content: "T-LINK vous accompagne dans votre recherche de financement et votre accès à la formation.",
    },
    {
      id: 4,
      title: "ME FORMER EN PRESENTIEL",
      content: "L'alternance entre cours théoriques avec des support technique et cours pratique sur matériel technique une formule gagnant-gagnant !",
    },
  ];

  return (
    <section className="bg-transparent py-12">
      <div className="container mx-auto max-w-[1170px] px-4">
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content Area */}
            <div className="flex flex-col space-y-8">
              <div>
                <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-wider text-tlink-blue uppercase bg-blue-50 rounded-full">
                  À propos de nous
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-2 leading-tight">
                  FORMATION T-LINK
                </h3>
                <div className="w-12 h-1 bg-tlink-blue rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sections.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all duration-300 group">
                    <h4 className="text-xs font-bold text-tlink-blue uppercase mb-2 tracking-widest">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600 m-0">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Area */}
            <div className="relative w-full aspect-square lg:aspect-auto lg:h-[450px] overflow-hidden rounded-2xl shadow-lg border-4 border-white">
              {assets.serverInfrastructure ? (
                <img
                  src={assets.serverInfrastructure}
                  alt="Infrastructure serveur T-Link"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
                  Image infrastructure indisponible
                </div>
              )}
              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-tlink-blue rounded-full opacity-10 blur-2xl"></div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-blue-400 rounded-full opacity-10 blur-3xl"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationTLinkInfo;
