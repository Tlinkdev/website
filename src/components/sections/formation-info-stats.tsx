import React from 'react';
import { GraduationCap, Clock, Settings, LifeBuoy, Bell, CheckCircle2, ArrowRight } from 'lucide-react';

const FormationInfoStats: React.FC = () => {
  const stats = [
    {
      value: "1",
      label: "Formateur Expert",
      icon: <Users2 className="w-8 h-8 text-blue-600" />,
      description: "Accompagnement personnalisé"
    },
    {
      value: "2",
      label: "Modules de Formation",
      icon: <BookOpen className="w-8 h-8 text-blue-600" />,
      description: "Programmes complets et à jour"
    },
    {
      value: "15",
      label: "Clients Satisfaits",
      icon: <LifeBuoy className="w-8 h-8 text-blue-600" />,
      description: "Retours d'expérience positifs"
    },
    {
      value: "8",
      label: "Partenaires",
      icon: <Bell className="w-8 h-8 text-blue-600" />,
      description: "Réseau professionnel étendu"
    },
  ];

  return (
    <section className="bg-white">
      {/* Introduction Section */}
      <div className="relative overflow-hidden py-24 bg-slate-50">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-slate-200/50 rounded-full blur-3xl" />
        
        <div className="container mx-auto max-w-6xl px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 mb-8 text-blue-700 bg-blue-100/60 rounded-full border border-blue-200/50">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-xs font-black uppercase tracking-widest">Excellence Académique</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.1]">
                  VOTRE <span className="text-blue-600">FORMATION</span> PROFESSIONNELLE
                </h2>
                
                  <div className="space-y-6 text-slate-700/90 leading-relaxed text-lg text-justify">
                    <p>
                      Les formations professionnelles sont une opportunité précieuse pour acquérir de nouvelles compétences et se perfectionner dans un domaine spécifique. 
                      Elles offrent aux individus la possibilité d&apos;élargir leurs connaissances, d&apos;améliorer leur employabilité et d&apos;ouvrir de nouvelles perspectives de carrière. 
                      Que ce soit par le biais de cours en présentiel, d&apos;ateliers pratiques ou de programmes en ligne, les formations professionnelles fournissent un enseignement spécialisé 
                      et adapté aux besoins du marché du travail.
                    </p>
                    
                    <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-600 shadow-sm shadow-blue-900/5">
                      <p className="font-semibold text-blue-900/80 italic">
                        "Un investissement précieux dans votre développement personnel et professionnel pour rester compétitif sur le marché du travail."
                      </p>
                    </div>
                  
                  <p>
                    Explorez les différentes options de formations professionnelles disponibles et découvrez comment elles peuvent vous aider à atteindre vos objectifs et à réaliser votre plein potentiel avec T-LINK.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-slate-900 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Formateurs Certifiés</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-900 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Matériel Réel</span>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-blue-400 opacity-20 rounded-[2.5rem] blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/20 aspect-[4/5] lg:aspect-[3/4]">
                  <img 
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200" 
                    alt="Formation Professionnelle T-Link" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                </div>
                
                {/* Floating Experience Card */}
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden sm:block animate-bounce-subtle">
                  <p className="text-4xl font-black text-blue-600 mb-1">5+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">Années<br/>d'expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight">
              T-LINK EN CHIFFRES
            </h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative bg-slate-50 p-10 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 border border-transparent hover:border-blue-100"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:bg-blue-600 transition-colors duration-500">
                  {React.cloneElement(stat.icon as React.ReactElement, { 
                    className: "w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" 
                  })}
                </div>
                <div className="space-y-2">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-5xl font-black text-slate-900">
                      {stat.value}
                    </span>
                    <span className="text-blue-600 font-black text-xl">+</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wide">
                    {stat.label}
                  </h4>
                  <p className="text-slate-500 text-sm font-medium">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Missing imports fix
import { Users2, BookOpen } from 'lucide-react';

export default FormationInfoStats;
