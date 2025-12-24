import React from 'react';
import { Network, ShieldCheck, Zap, Globe } from 'lucide-react';

const AgregateurReseaux = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-navy mb-8 leading-tight">
            Agrégateur de réseaux d’infrastructures : <br />
            <span className="text-primary-blue">Un service au-delà des normes</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Interconnecté à l’ensemble des réseaux d’infrastructure du territoire (opérateurs historiques et alternatifs, réseaux d’initiative publique, DSP, boucles métropolitaines), nous avons très largement investi pour créer des outils permettant d’identifier l’infrastructure réseau la plus adaptée sur chacun de vos sites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: ShieldCheck, title: "Sécurité Maximale", desc: "Niveaux de protection élevés pour vos données." },
            { icon: Zap, title: "Performance Optimisée", desc: "Débits et latence adaptés à vos besoins." },
            { icon: Globe, title: "Disponibilité Totale", desc: "Réseaux résilients et redondants." }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary-blue group-hover:text-white transition-colors">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-deep-navy mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-primary-blue/5 backdrop-blur-sm z-10 flex items-center justify-center pointer-events-none">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center animate-pulse">
              <Network className="w-10 h-10 text-primary-blue" />
            </div>
          </div>
          <img
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-8-10.jpg"
            alt="Agrégateur de réseaux"
            className="w-full h-[500px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AgregateurReseaux;