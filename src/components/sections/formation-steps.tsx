import React from 'react';
import { Accessibility, Phone, MapPin, ExternalLink } from 'lucide-react';

const FormationSteps: React.FC = () => {
  return (
    <section className="relative py-16 bg-white overflow-hidden font-sans">
      {/* Background Decorative Waves */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-auto opacity-10"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#0ea5e9"
            fillOpacity="0.5"
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,149.3C672,149,768,203,864,224C960,245,1056,235,1152,202.7C1248,171,1344,117,1392,90.7L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
        <svg
          className="absolute bottom-0 right-0 w-full h-auto opacity-10 rotate-180"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#84cc16"
            fillOpacity="0.4"
            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header with Logo and Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex items-center space-x-4">
            <img src="/src/assets/logo-tlink.png" alt="T-link Logo" className="h-16 w-auto" />
            <div className="text-[#0ea5e9] font-bold leading-tight">
              <div className="text-2xl">T-link</div>
              <div className="text-sm">Network Operateur</div>
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-700 uppercase tracking-wide">
            FORMATION TECHNICIEN INSTALLATION TELECOM
          </h1>
        </div>

        {/* Subtitle and Intro */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-600 mb-6 uppercase">
            UNE FORMATION EN PRESENTIEL DE 35H POUR ATTEINDRE L'EXCELLENCE
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            T-link Network Operateur vous offre un plan de formation sur mesure qui vous permet d'accéder à la formation technique de référence.
          </p>
        </div>

        {/* Steps Section */}
        <div className="bg-white/40 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-gray-600 text-center mb-10 italic">
            Quelques étapes simples et c'est parti en moins de trois semaine !!!
          </h3>

          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {[
                "Je me préinscris",
                "Je suis recontacté sous 3 à 5 jours maximum",
                "J'échange avec mon conseillé dédié",
                "Je reçois et renvoi mon dossier d'inscription",
                "Je suis convoquer à ma formation",
                "Je me forme en moins de cinq journées",
                "J'obtient ma compétence"
              ].map((step, index) => (
                <li key={index} className="flex items-start space-x-4 group">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0ea5e9] text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-110 transition-transform">
                    {index + 1}
                  </span>
                  <p className="text-lg md:text-xl text-gray-700 font-medium pt-0.5">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Info */}
        <div className="space-y-10">
          {/* Accessibility */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="p-4 bg-sky-100 rounded-full">
              <Accessibility className="w-12 h-12 text-[#0ea5e9]" />
            </div>
            <p className="text-gray-600 max-w-2xl font-medium">
              Pour toute demande concernant l'accès aux personnes en situation de handicap nous sommes à votre écoute via le formulaire <span className="font-bold text-[#0ea5e9]">ACCES PSH</span>
            </p>
          </div>

          {/* Access Info */}
          <div className="bg-gray-50/80 p-6 rounded-2xl border border-gray-100 text-sm text-gray-500 leading-relaxed text-center">
            <p className="mb-2">
              <span className="font-bold uppercase">ACCES PARC D'ACTIVITÉ DE SATHONAY CAMP</span> BUS: ligne 9 Cordeliers » Sathonay Camp arrêt Castellane / TRAIN: TER arrêt RILLIEUX-SATHONAY CAMP (6 min à pied)
            </p>
            <p>
              Commodités environnante: HOTEL VAL DE SOANE - MH LA ROSE DES VENTS / Restaurants divers dans un rayon de 2 km <span className="italic block mt-1">Version juillet 2025</span>
            </p>
          </div>

          {/* Contact and Links */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-6 border-t border-gray-100">
            <div className="flex items-center space-x-3 text-lg font-bold text-gray-700">
              <Phone className="w-6 h-6 text-[#0ea5e9]" />
              <span>CONTACTEZ NOUS : 04 26 78 75 35</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold text-gray-500">
              <a href="#" className="hover:text-[#0ea5e9] transition-colors uppercase tracking-tighter">ACCES PSH</a>
              <span className="text-gray-300">|</span>
              <a href="#" className="hover:text-[#0ea5e9] transition-colors uppercase tracking-tighter">DEVIS ENTREPRISE</a>
              <span className="text-gray-300">|</span>
              <a href="#" className="hover:text-[#0ea5e9] transition-colors uppercase tracking-tighter">PREINSCRIPTION</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationSteps;
