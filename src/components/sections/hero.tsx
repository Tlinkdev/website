import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20 bg-black">
      {/* Background Image - Optional: can be removed or kept with low opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ 
          backgroundImage: `url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/hero-bg-Df626vlE-10.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Radial Glow Effect - Adjusted to be more subtle and neutral */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10 pt-32 lg:pt-40">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-in fade-in duration-700">
            <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
            <span className="text-white/90 text-[14px] font-semibold tracking-wide">Opérateur Télécom B2B</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
            VoIP, Fibre, Cloud &amp;
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
              Communication Unifiée
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
            Accompagnez votre entreprise dans sa transition digitale avec un partenaire télécom expert et dédié aux professionnels.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
            <a 
              href="/offres" 
              className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
            >
              Nos Offres
              <ArrowRight className="h-5 w-5" />
            </a>
            <a 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all hover:-translate-y-1"
            >
              Demander un devis
            </a>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pt-10 border-t border-white/10 animate-in slide-in-from-bottom-14 duration-700">
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-[40px] font-heading font-bold text-white mb-1">15+</div>
              <div className="text-white/60 text-[14px] font-medium uppercase tracking-wider">Années d'expertise</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-[40px] font-heading font-bold text-white mb-1">500+</div>
              <div className="text-white/60 text-[14px] font-medium uppercase tracking-wider">Entreprises connectées</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-[40px] font-heading font-bold text-white mb-1">99.9%</div>
              <div className="text-white/60 text-[14px] font-medium uppercase tracking-wider">Disponibilité réseau</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

export default Hero;