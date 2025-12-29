import React from 'react';
import { Building2, CircleCheck, ArrowRight, Network, Shield, Globe } from 'lucide-react';

const AboutDedicated = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-50/50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Content */}
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold mb-6 uppercase tracking-widest self-start">
              <Building2 className="h-3.5 w-3.5" />
              À propos de T-Link
            </div>
            
            <h2 className="text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.1] text-slate-900 mb-8">
              Un Opérateur Dédié au <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Monde Professionnel</span>
            </h2>
            
            <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-xl">
              Opérateur télécom, T-linK est présent sur le segment de la communication et de la transition vers l'Internet Protocole. 
              Nous nous plaçons dans une démarche d'innovation continue pour offrir un réseau capable d'absorber la hausse spectaculaire 
              des usages internet et vous accompagner dans votre transformation digitale.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {[
                "Infrastructure réseau propriétaire",
                "Solutions sur mesure",
                "Interlocuteur unique",
                "Support 24/7 de proximité"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CircleCheck className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  <span className="text-slate-700 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
            
            <a 
              href="/a-propos" 
              className="group inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 self-start"
            >
              En savoir plus sur notre expertise
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right Column: Dynamic Cards */}
          <div className="relative lg:h-[600px] flex items-center">
            {/* Main feature card */}
            <div className="relative z-20 w-full sm:w-4/5 lg:w-3/4 mx-auto p-8 bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-slate-100">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-6 rounded-2xl bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-200">
                  <Network className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Infrastructure</h3>
                <p className="text-slate-500 leading-relaxed">
                  Notre réseau propriétaire haute performance garantit une stabilité et une réactivité optimale pour vos applications critiques.
                </p>
              </div>
            </div>

            {/* Floating side card 1: Security */}
            <div className="hidden sm:block absolute top-0 -right-4 lg:-right-8 z-30 w-56 p-6 bg-white rounded-3xl shadow-xl border border-slate-50 translate-y-12 animate-float">
              <div className="w-10 h-10 mb-4 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Shield className="h-5 w-5 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Sécurité</h4>
              <p className="text-xs text-slate-500">Protection intégrée et confidentialité de vos données.</p>
            </div>

            {/* Floating side card 2: Coverage */}
            <div className="hidden sm:block absolute bottom-0 -left-4 lg:-left-8 z-30 w-56 p-6 bg-white rounded-3xl shadow-xl border border-slate-50 -translate-y-12 animate-float-delayed">
              <div className="w-10 h-10 mb-4 rounded-xl bg-blue-50 flex items-center justify-center">
                <Globe className="h-5 w-5 text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Couverture</h4>
              <p className="text-xs text-slate-500">Une présence nationale étendue pour tous vos sites.</p>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-dashed border-blue-100 rounded-full -z-10 animate-[spin_60s_linear_infinite] opacity-50" />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(3rem); }
          50% { transform: translateY(2rem); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(-3rem); }
          50% { transform: translateY(-4rem); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default AboutDedicated;