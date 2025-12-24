import React from 'react';
import { Smartphone, Wifi, Globe, Users, ArrowDownUp, ShieldHalf } from 'lucide-react';

const SavoirFaire = () => {
  const expertise = [
    {
      icon: <Smartphone size={32} />,
      label: "Mobile",
      description: "Solutions de mobilité performantes et flexibles pour vos collaborateurs."
    },
    {
      icon: <Wifi size={32} />,
      label: "WiFi",
      description: "Infrastructures WiFi professionnelles sécurisées et haut débit."
    },
    {
      icon: <Globe size={32} />,
      label: "VPN",
      description: "Interconnexion sécurisée de vos sites et accès distants."
    },
    {
      icon: <Users size={32} />,
      label: "Communication unifiée",
      description: "Convergence de vos outils de communication pour plus d'efficacité."
    },
    {
      icon: <ArrowDownUp size={32} />,
      label: "Fibre",
      description: "Très Haut Débit dédié pour une connectivité sans compromis."
    },
    {
      icon: <ShieldHalf size={32} />,
      label: "Sécurité",
      description: "Protection avancée de vos données et de vos réseaux."
    },
  ];

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 mb-6 tracking-tight">
            Un Savoir-Faire <span className="text-[#2563EB]">Unique</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Avec l'évolution des usages et l'arrivée du tout IP, le lien internet et les connexions occupent une place centrale. Nous vous accompagnons avec une expertise 360°.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#2563EB]/30 transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.1)] hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-[#2563EB] mb-6 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">
                {item.label}
              </h3>
              <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SavoirFaire;