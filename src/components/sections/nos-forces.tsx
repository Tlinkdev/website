import React from 'react';
import { Rocket, Settings, Handshake, ShieldCheck } from 'lucide-react';

const NosForcesSection = () => {
  const forces = [
    {
      title: "Une agilité inouïe",
      description: "Nous faisons preuve de flexibilité et de réactivité dans l'accompagnement et la conduite des projets. Nous tissons une relation de proximité personnalisée.",
      icon: <Rocket className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      title: "Une expertise unique",
      description: "Nous nous démarquons par notre savoir-faire technique et offrons un service robuste. Nous nous adaptons proactivement aux innovations du secteur.",
      icon: <Settings className="w-6 h-6" />,
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      title: "Un engagement permanent",
      description: "Nous oeuvrons collectivement à la satisfaction de nos clients. Nous sommes tous impliqués et engagés pour la réussite de l'ensemble de nos projets.",
      icon: <Handshake className="w-6 h-6" />,
      gradient: "from-teal-400 to-emerald-400"
    },
    {
      title: "Une solidité durable",
      description: "Nous bénéficions d'une stabilité financière et structurelle qui nous permet d'établir des partenariats solides et durables fondés sur la confiance.",
      icon: <ShieldCheck className="w-6 h-6" />,
      gradient: "from-blue-600 to-indigo-600"
    },
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-[#0F172A]">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-teal-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white mb-6 tracking-tight">
            Nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">Forces</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Quatre piliers fondamentaux qui font de T-Link un partenaire de confiance pour votre transformation digitale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {forces.map((force, index) => (
            <div 
              key={index} 
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/[0.08] transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${force.gradient} flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                {force.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 font-display">
                {force.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed font-sans">
                {force.description}
              </p>

              {/* Hover highlight effect */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${force.gradient} group-hover:w-full transition-all duration-500 rounded-b-2xl`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NosForcesSection;