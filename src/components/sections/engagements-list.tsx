import React from 'react';
import { Users, Lightbulb, MapPin, Target, CheckCircle2 } from 'lucide-react';

const engagementsData = [
  {
    title: "SENS DU CLIENT",
    subtitle: "Notre Priorité Absolue",
    description: "Mettre le service au client au cœur de l’entreprise, c’est avoir le souci de le servir et d’être à l’écoute de ses besoins. La satisfaction du client est l’objectif premier, chaque client doit être unique.",
    icon: <Users className="h-6 w-6 text-[#2563EB]" />,
    image: "/engagements/ev201.png"
  },
  {
    title: "INNOVATIONS",
    subtitle: "Défis Technologiques",
    description: "Nous associons étroitement nos fournisseurs et nos prestataires aux défis technologiques de l’avenir dans une optique de compétitivité et d’évolution. Etre précurseur ne peut être qu’un atout.",
    icon: <Lightbulb className="h-6 w-6 text-[#2563EB]" />,
    image: "/engagements/ev202.png"
  },
  {
    title: "PROXIMITÉ",
    subtitle: "Opérateur Made In Lyon",
    description: "Un opérateur lyonnais avec une influence locale et un réseau national qui centralise le service pour être toujours plus proche de vous.",
    icon: <MapPin className="h-6 w-6 text-[#2563EB]" />,
    image: "/engagements/ev203.png"
  },
  {
    title: "ENGAGEMENT",
    subtitle: "Performance & Excellence",
    description: "Viser l’excellence et la performance, s'engager à déployer un esprit collectif de conquête, à permettre à chacun de développer son potentiel dans l’entreprise.",
    icon: <Target className="h-6 w-6 text-[#2563EB]" />,
    image: "/engagements/ev204.png"
  }
];

const EngagementsList = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50/50 rounded-full blur-3xl -mr-20 -mt-20 z-0" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-teal-50/50 rounded-full blur-3xl -ml-20 -mb-20 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
            NOS ENGAGEMENTS
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#2DD4BF] to-[#2563EB] mx-auto rounded-full mb-8" />
          <p className="text-slate-600 text-lg leading-relaxed">
            Chez T-Link, nous transformons nos promesses en actions concrètes pour garantir 
            le succès de votre transformation numérique.
          </p>
        </div>

        <div className="space-y-24">
          {engagementsData.map((item, index) => (
            <div 
              key={item.title} 
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#2DD4BF] to-[#2563EB] rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-2xl bg-slate-50 flex items-center justify-center p-12">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shadow-inner border border-blue-100">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-bold text-slate-900">{item.title}</h3>
                    <p className="text-[#2DD4BF] font-bold text-sm tracking-widest uppercase">{item.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 text-[#2563EB] font-bold text-sm tracking-wide uppercase">
                  <CheckCircle2 className="h-5 w-5" />
                  Engagement T-Link Garanti
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Proverb Quote */}
        <div className="mt-32 max-w-4xl mx-auto">
          <div className="relative p-12 rounded-[3rem] bg-slate-50 border border-slate-100 overflow-hidden text-center">
            <div className="absolute top-0 left-0 p-8 opacity-10">
              <svg width="60" height="45" viewBox="0 0 60 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 45V19.2857C0 13.0714 1.28571 8.35714 3.85714 5.14286C6.42857 1.71429 10.7143 0 16.7143 0V9C13.5 9 11.5714 9.85714 10.9286 11.5714C10.2857 13.0714 9.96429 15.6429 9.96429 19.2857H19.2857V45H0ZM33.4286 45V19.2857C33.4286 13.0714 34.7143 8.35714 37.2857 5.14286C39.8571 1.71429 44.1429 0 50.1429 0V9C46.9286 9 45 9.85714 44.3571 11.5714C43.7143 13.0714 43.3929 15.6429 43.3929 19.2857H52.7143V45H33.4286Z" fill="#2563EB"/>
              </svg>
            </div>
            
            <blockquote className="relative z-10">
              <p className="text-2xl md:text-3xl font-medium italic text-slate-800 leading-relaxed mb-6">
                &quot; Quand souffle le vent du changement, certains construisent des murs, d’autres des moulins &quot;
              </p>
              <footer className="text-[#2DD4BF] font-bold tracking-widest uppercase text-sm">
                Proverbe chinois
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementsList;