import React from 'react';

const TechnicianCourseDetails: React.FC = () => {
  return (
    <section className="bg-transparent py-12">
      <div className="container mx-auto px-4 max-w-[1170px]">
        <div className="flex flex-col lg:flex-row rounded-3xl overflow-hidden bg-white shadow-xl border border-slate-100">
          {/* Left Side: Content */}
          <div className="w-full lg:w-[60%] p-8 lg:p-12">
            <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-wider text-tlink-blue uppercase bg-blue-50 rounded-full">
              Formation Technique
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-8 leading-tight">
              Technicien Installation Telecom et Réseau
            </h3>
            
            <p className="text-slate-600 mb-8 text-lg">
              Notion de base sur la programmation et la mise en place technique de système de communication.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover duration-300 hover:shadow-md">
                <div className="p-2 bg-white rounded-xl shadow-sm mb-3">
                  <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_time-1.svg" 
                    alt="Durée" 
                    className="w-6 h-6"
                  />
                </div>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Durée</span>
                <span className="text-slate-900 font-bold">35 Heures</span>
              </div>

              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover duration-300 hover:shadow-md">
                <div className="p-2 bg-white rounded-xl shadow-sm mb-3">
                  <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_euro-2.svg" 
                    alt="Prix" 
                    className="w-6 h-6"
                  />
                </div>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Prix</span>
                <span className="text-slate-900 font-bold">2 380 €</span>
              </div>

              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover duration-300 hover:shadow-md">
                <div className="p-2 bg-white rounded-xl shadow-sm mb-3">
                  <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_participant-3.svg" 
                    alt="Participants" 
                    className="w-6 h-6"
                  />
                </div>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Participants</span>
                <span className="text-slate-900 font-bold">1 à 12 pers.</span>
              </div>
            </div>

            {/* Detailed Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 text-tlink-blue text-sm font-bold uppercase tracking-widest mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-tlink-blue"></span>
                    Public concerné
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    Toute personne ayant un attrait pour l’IT et/ou voulant évoluer dans le domaine de la technique télécom.
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-tlink-blue text-sm font-bold uppercase tracking-widest mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-tlink-blue"></span>
                    Prérequis
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    Maîtrise de la langue française.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                <h4 className="flex items-center gap-2 text-tlink-blue text-sm font-bold uppercase tracking-widest mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-tlink-blue"></span>
                  Objectifs
                </h4>
                <p className="text-slate-600 leading-relaxed italic">
                  "Devenir technicien d’installation télécom et réseau, savoir administrer un système de communication et savoir raccorder un système télécom en entreprise."
                </p>
              </div>
            </div>

            {/* Bottom Footer Info */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">
                  TK
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Référent pédagogique</p>
                  <p className="text-slate-900 font-bold">TAZIR KARIM</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-amber-50 px-6 py-3 rounded-2xl border border-amber-100">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_Certificat_aptitude-4.svg" 
                  alt="Certification" 
                  className="w-8 h-8"
                />
                <p className="text-amber-900 text-xs font-extrabold uppercase leading-tight tracking-tight">
                  Attestation des acquis et <br/>certificat technique
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Image with Overlay */}
          <div className="w-full lg:w-[40%] relative min-h-[400px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo1-8.jpeg"
              alt="Technicien installation télécom et réseau"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tlink-blue/40 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicianCourseDetails;
