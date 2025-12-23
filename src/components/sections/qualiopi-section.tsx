import React from 'react';
import { Link } from 'react-router-dom';

export const QualiopiSection = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 text-center">
          <h2 className="text-sm font-bold text-tlink-blue uppercase tracking-[0.2em] mb-12">Action de Formation</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
            <Link to="/politique-confidentialite" className="shrink-0 transition-transform duration-300 hover:scale-105">
              <img 
                alt="Certification Qualiopi" 
                src="https://tlinkoperateur.com/images/qualiopi.png" 
                className="h-40 w-auto object-contain"
              />
            </Link>

            <div className="text-left max-w-xl">
              <p className="text-slate-600 mb-6 leading-relaxed">
                T-LINK NETWORK OPERATEUR est un établissement de formation agréé sous le numéro <span className="font-bold text-slate-900">84692118369</span>. 
                Inscrit au RCS LYON (Siret 85152424900014), code NAF 4652Z.
              </p>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                &copy; 2019 - 2025 T-LINK FORMATION. Tous droits réservés.
              </p>
            </div>
          </div>
            
          <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-slate-50">
            <Link 
              to="/politique-confidentialite" 
              className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-tlink-blue hover:text-white hover:border-tlink-blue transition-all duration-300"
            >
              Certificat & Attestation
            </Link>
            <a 
              href="#reclamation" 
              className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-tlink-blue hover:text-white hover:border-tlink-blue transition-all duration-300"
            >
              Réclamation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualiopiSection;
