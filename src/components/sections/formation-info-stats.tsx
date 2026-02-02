import React from 'react';
import { GraduationCap, BookOpen, UserCheck, Users2, Clock, Settings, LifeBuoy, Bell } from 'lucide-react';

const FormationInfoStats: React.FC = () => {
    const stats = [
      {
        value: "1",
        label: "FORMATEUR",
        icon: <Clock className="absolute -right-4 -bottom-4 w-24 h-24 md:w-32 md:h-32 opacity-10 text-white transform -rotate-12" />,
      },
      {
        value: "2",
        label: "MODULES DE FORMATION",
        icon: <Settings className="absolute -right-4 -bottom-4 w-24 h-24 md:w-32 md:h-32 opacity-10 text-white transform rotate-12" />,
      },
      {
        value: "15",
        label: "CLIENTS SATISFAITS",
        icon: <LifeBuoy className="absolute -right-4 -bottom-4 w-24 h-24 md:w-32 md:h-32 opacity-10 text-white transform -rotate-6" />,
      },
      {
        value: "8",
        label: "PARTENAIRES",
        icon: <Bell className="absolute -right-4 -bottom-4 w-24 h-24 md:w-32 md:h-32 opacity-10 text-white transform rotate-6" />,
      },
    ];

    return (
      <section className="flex flex-col">
        {/* Top Blue Text Section */}
        <div className="bg-[#1E7DCB] py-12 md:py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <p className="text-white text-base md:text-lg leading-relaxed md:leading-loose text-center md:text-justify">
              Les formations professionnelles sont une opportunité précieuse pour acquérir de nouvelles compétences et se perfectionner dans un domaine spécifique. Elles offrent aux individus la possibilité d'élargir leurs connaissances, d'améliorer leur employabilité et d'ouvrir de nouvelles perspectives de carrière. Que ce soit par le biais de cours en présentiel, d'ateliers pratiques ou de programmes en ligne, les formations professionnelles fournissent un enseignement spécialisé et adapté aux besoins du marché du travail. Les formations professionnelles couvrent une vaste gamme de domaines, allant de la gestion d'entreprise à la technologie de pointe, en passant par les métiers artisanaux et les compétences techniques. Elles sont dispensées par des formateurs qualifiés et expérimentés qui partagent leur expertise et leur savoir-faire avec les participants. Ces formations offrent également une occasion de réseautage et de partage d'expériences avec d'autres professionnels du même secteur. Que vous soyez déjà en poste et cherchez à renforcer vos compétences, en reconversion professionnelle ou simplement désireux d'explorer de nouvelles opportunités, les formations professionnelles sont un investissement précieux dans votre développement personnel et professionnel. Elles vous permettent de rester compétitif sur le marché du travail en évoluant constamment et en vous adaptant aux exigences changeantes de votre domaine. Explorez les différentes options de formations professionnelles disponibles et découvrez comment elles peuvent vous aider à atteindre vos objectifs et à réaliser votre plein potentiel.
            </p>
          </div>
        </div>

        {/* Middle White Title Section */}
        <div className="bg-white py-12 text-center">
          <div className="container mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-slate-800 uppercase tracking-wider mb-2 px-4">
              QUELQUES CHIFFRES
            </h2>
            <p className="text-sm md:text-base font-bold text-slate-700 uppercase tracking-widest">
              T-LINK
            </p>
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="bg-[#0055A4] py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="relative flex flex-col items-center justify-center text-center group"
                >
                  <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full border-4 border-white/10 bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center overflow-hidden transition-all duration-500 hover:border-white/30 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    {/* Background Icon */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {React.cloneElement(stat.icon as React.ReactElement, {
                        className: "w-32 h-32 md:w-40 md:h-40 opacity-[0.03] text-white transition-transform duration-700 group-hover:scale-125 group-hover:rotate-12"
                      })}
                    </div>
                    
                    <div className="relative z-10 p-6">
                      <span className="text-5xl md:text-6xl lg:text-7xl font-black text-white block leading-none transition-transform duration-500 group-hover:scale-110">
                        {stat.value}
                      </span>
                      <div className="w-12 h-1 bg-white/30 mx-auto my-3 rounded-full group-hover:w-20 group-hover:bg-white/50 transition-all duration-500" />
                      <span className="text-xs md:text-sm font-bold text-white uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

export default FormationInfoStats;
