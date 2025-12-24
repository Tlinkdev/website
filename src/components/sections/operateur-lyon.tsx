import React from 'react';

const OperateurLyon = () => {
  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 mb-6">
              <span className="text-[#2563EB] text-[13px] font-bold uppercase tracking-wider">Ancrage Local</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Un Opérateur <span className="text-[#2563EB]">Made in Lyon</span>
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-sans">
                T-link network opérateur bénéficie d'une implantation régionale avec cette identité locale qui nous caractérise, tout en profitant des évolutions techniques et commerciales de nos partenariats nationaux.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-sans">
                Notre développement constant ne nous empêche pas de rester au plus proche de nos clients, garantissant une réactivité et une écoute que seuls les acteurs de proximité peuvent offrir.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8 py-8 border-t border-slate-100">
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">Lyon</div>
                <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Siège Social</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">France</div>
                <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Rayonnement National</div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 bg-slate-50 rounded-3xl p-8 md:p-12 shadow-2xl shadow-slate-200/50">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/Carte-de-France-tlink-operateur-3.jpg"
                alt="Carte de France T-Link Network Opérateur"
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#2563EB]/5 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#2DD4BF]/10 rounded-full blur-3xl -z-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OperateurLyon;