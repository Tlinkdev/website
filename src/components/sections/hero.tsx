import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import heroBg from '@/assets/home/hero-bg.png';

const Hero = () => {
  const isMobile = useIsMobile();
  
  return (
    <section 
      className="relative flex items-center justify-center overflow-hidden -mt-20"
      style={{ minHeight: '100vh', contain: 'layout' }}
    >
      <img 
        src={heroBg}
        alt=""
        width={isMobile ? 768 : 1920}
        height={isMobile ? 512 : 1080}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        decoding="async"
        aria-hidden="true"
        style={{ contentVisibility: 'auto', containIntrinsicSize: isMobile ? '768px 512px' : '1920px 1080px' }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40" />
      
      <div className="container mx-auto px-4 relative z-10 pt-32 lg:pt-40">
        <div className="max-w-4xl">
          <div className={`inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8 ${!isMobile ? 'backdrop-blur-md' : ''}`}>
            <span className="w-2 h-2 bg-[#2DD4BF] rounded-full" style={{ minWidth: '8px', minHeight: '8px' }}></span>
            <span className="text-white/90 text-sm font-semibold tracking-wide">Opérateur Télécom B2B</span>
          </div>

          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight"
            style={{ minHeight: isMobile ? '144px' : '180px' }}
          >
            VoIP, Fibre, Cloud &
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
              Communication Unifiée
            </span>
          </h1>

          <p 
            className="text-lg lg:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed"
            style={{ minHeight: isMobile ? '78px' : '56px' }}
          >
            Accompagnez votre entreprise dans sa transition digitale avec un partenaire télécom expert et dédié aux professionnels.
          </p>

          <div className="flex flex-wrap gap-4 mb-16" style={{ minHeight: '56px' }}>
            <Link 
              to="/offres" 
              className={`group inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold transition-all ${!isMobile ? 'hover:bg-[#2563EB]/90 hover:-translate-y-1 shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)]' : ''}`}
            >
              Nos Offres
              <ArrowRight className={`h-5 w-5 ${!isMobile ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
            </Link>
            <Link 
              to="/contact?subject=Demande%20de%20devis" 
              className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold border border-white/20 bg-white/5 text-white transition-all ${!isMobile ? 'backdrop-blur-md hover:bg-white/10 hover:-translate-y-1' : ''}`}
            >
              Demander un devis
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pt-10 border-t border-white/10">
            <div className="text-center md:text-left" style={{ minHeight: '64px' }}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">15+</div>
              <div className="text-white/70 text-sm font-medium uppercase tracking-wider">Années d'expertise</div>
            </div>
            <div className="text-center md:text-left" style={{ minHeight: '64px' }}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-white/70 text-sm font-medium uppercase tracking-wider">Entreprises connectées</div>
            </div>
            <div className="text-center md:text-left" style={{ minHeight: '64px' }}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">99.9%</div>
              <div className="text-white/70 text-sm font-medium uppercase tracking-wider">Disponibilité réseau</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent" />
    </section>
  );
};

export default Hero;
