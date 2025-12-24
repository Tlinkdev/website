import React from 'react';
import { Building2, Users, Target } from 'lucide-react';

const HeroSociete: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-slate-50 -z-10"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-blue/5 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100 text-primary-blue text-sm font-bold mb-8">
            <Building2 className="w-4 h-4" />
            T-Link Network Opérateur
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold text-deep-navy mb-8 leading-[1.1]">
            L'expert télécom au service de votre <span className="text-primary-blue">croissance</span>
          </h1>
          
          <p className="text-xl text-slate-600 leading-relaxed mb-12">
            Créé en 2019, T-Link est un opérateur de services de télécommunications exclusivement dédié au marché des professionnels. Notre mission est d'accompagner la transformation digitale de votre entreprise avec des solutions agiles et innovantes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { icon: Target, title: "Mission", desc: "Simplifier la gestion de vos télécoms." },
              { icon: Users, title: "Équipe", desc: "Des experts passionnés à votre écoute." },
              { icon: Building2, title: "Siège", desc: "Basé à Sathonay-Camp, Lyon." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 bg-primary-blue/10 rounded-xl flex items-center justify-center mb-4 text-primary-blue">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-deep-navy mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSociete;