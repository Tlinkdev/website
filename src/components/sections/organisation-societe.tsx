import React from 'react';
import { Network, ShieldCheck, Headphones } from 'lucide-react';

const OrganisationSociete: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-navy mb-4">Notre Engagement</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Nous plaçons la voix du client au cœur de notre démarche pour bâtir une relation de confiance durable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:flex lg:flex-row-reverse items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-blue/10 rounded-[2.5rem] blur-2xl"></div>
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/societe-2.jpg"
                alt="Engagement client"
                className="relative rounded-[2rem] shadow-2xl w-full object-cover h-[400px]"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="space-y-12">
              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-deep-navy">Transparence Totale</h3>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed pl-16">
                  Vous avez accès au même niveau d'information que nos propres collaborateurs grâce à votre espace client dédié et nos indicateurs de performance en temps réel.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <Network className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-deep-navy">Proximité Locale</h3>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed pl-16">
                  Nos équipes sont basées localement pour garantir une réactivité maximale et une connaissance parfaite de vos enjeux régionaux.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-deep-navy">Accompagnement Dédié</h3>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed pl-16">
                  Un interlocuteur unique vous accompagne tout au long de la vie de votre contrat, de l'audit initial à l'exploitation quotidienne.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganisationSociete;