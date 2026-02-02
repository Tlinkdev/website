import React from 'react';
import { Accessibility, Phone, ChevronRight } from 'lucide-react';

const FormationSteps: React.FC = () => {
  const steps = [
    "Je me préinscris",
    "Je suis recontacté sous 3 à 5 jours maximum",
    "J’échange avec mon conseillé dédié",
    "Je reçois et renvoi mon dossier d’inscription",
    "Je suis convoqué à ma formation",
    "Je me forme en moins de cinq journées",
    "J’obtiens ma compétence"
  ];

  return (
    <section className="bg-white py-16 relative overflow-hidden">
      {/* Decorative abstract background elements matching the image style */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M400 0C300 100 200 150 100 200S0 400 0 500s100 200 200 300" stroke="url(#paint0_linear)" strokeWidth="40" />
          <defs>
            <linearGradient id="paint0_linear" x1="0" y1="0" x2="400" y2="800" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute top-0 left-0 w-1/4 h-full opacity-10 pointer-events-none transform -scale-x-100">
        <svg viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M400 0C300 100 200 150 100 200S0 400 0 500s100 200 200 300" stroke="url(#paint1_linear)" strokeWidth="30" />
          <defs>
            <linearGradient id="paint1_linear" x1="0" y1="0" x2="400" y2="800" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            FORMATION TECHNICIEN INSTALLATION TELECOM
          </h2>
          <h3 className="text-lg md:text-xl font-medium text-slate-600 mb-8 uppercase tracking-wide">
            UNE FORMATION EN PRESENTIEL DE 35H POUR ATTEINDRE L’EXCELLENCE
          </h3>
          
          <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-12">
            <p>
              T-link Network Operateur vous offre un plan de formation sur mesure qui vous permet d’accéder à la formation technique de référence.
            </p>
            <p className="font-semibold text-slate-800">
              Quelques étapes simples et c’est parti en moins de trois semaines !!!
            </p>
          </div>

          <div className="grid gap-4 max-w-2xl mx-auto text-left mb-16">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4 bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm">
                  {index + 1}
                </span>
                <p className="text-slate-700 font-medium pt-1">{step}</p>
              </div>
            ))}
          </div>

          <div className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 text-left">
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-200">
                <Accessibility className="w-8 h-8" />
              </div>
              <p className="text-slate-700 font-medium">
                Pour toute demande concernant l’accès aux personnes en situation de handicap nous sommes à votre écoute via le formulaire <span className="text-blue-600 font-bold">ACCES PSH</span>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-sm text-slate-500 border-t border-slate-200 pt-8">
              <div>
                <p className="font-bold text-slate-700 mb-2 uppercase tracking-tighter text-xs">Accès & Localisation</p>
                <p className="leading-relaxed">
                  ACCES PARC D’ACTIVITÉ DE SATHONAY CAMP BUS: ligne 9 Cordeliers » Sathonay Camp arrêt Castellane / TRAIN: TER arrêt RILLIEUX-SATHONAY CAMP (6 min à pied)
                </p>
                <p className="mt-2">
                  Commodités environnantes: HOTEL VAL DE SOANE - MH LA ROSE DES VENTS / Restaurants divers dans un rayon de 2 km
                </p>
                <p className="mt-2 text-xs opacity-60">Version juillet 2025</p>
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <p className="font-bold text-slate-700 mb-2 uppercase tracking-tighter text-xs">Contact</p>
                  <div className="flex items-center space-x-2 text-blue-600 font-bold text-lg">
                    <Phone className="w-5 h-5" />
                    <a href="tel:0426787535">04 26 78 75 35</a>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-4 font-bold text-xs uppercase tracking-widest text-slate-400">
                  <span className="text-blue-600 cursor-pointer hover:text-blue-800 transition-colors">ACCES PSH</span>
                  <span>|</span>
                  <span className="text-blue-600 cursor-pointer hover:text-blue-800 transition-colors">DEVIS ENTREPRISE</span>
                  <span>|</span>
                  <span className="text-blue-600 cursor-pointer hover:text-blue-800 transition-colors">PREINSCRIPTION</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationSteps;
