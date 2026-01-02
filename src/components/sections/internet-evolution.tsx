import { Globe } from 'lucide-react';
import evolutionImg from '@/assets/home/internet-evolution.png';

const InternetEvolution = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" style={{ contain: 'layout' }}>
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div 
            className="relative order-2 lg:order-1 flex justify-center lg:justify-start"
            style={{ minHeight: '300px' }}
          >
            <img
              src={evolutionImg}
              alt="L'Évolution des Usages d'Internet"
              className="w-full max-w-[300px] h-auto object-contain"
              width="300"
              height="300"
              loading="lazy"
              decoding="async"
              style={{ contentVisibility: 'auto', containIntrinsicSize: '300px 300px' }}
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-6 uppercase tracking-wider">
              <Globe className="h-4 w-4" style={{ minWidth: '16px', minHeight: '16px' }} />
              CONNECTIVITÉ
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-8 leading-tight">
              L&apos;Évolution des Usages <span className="text-primary">d&apos;Internet</span>
            </h2>

            <div className="space-y-6">
              <p className="text-slate-600 text-lg leading-relaxed">
                La connexion internet en entreprise est devenue vitale. Tous les flux transitent
                par ce lien : téléphonie, messagerie, raccordement des agences distantes,
                travail sur le net en mode cloud et flux de dématérialisation.
              </p>
              
              <p className="text-slate-600 text-lg leading-relaxed">
                Cette connexion devient un véritable cordon ombilical qui relie votre entreprise au reste
                du monde. <span className="font-semibold text-primary">Le choix du partenaire qui va raccorder votre entreprise devient essentiel.</span>
              </p>
            </div>

            <div className="mt-10 w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternetEvolution;
