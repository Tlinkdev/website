import React from 'react';
import heroImg from '@/assets/pages/telephonie-overview/hero.jpg';

const EquipementsHero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center -mt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Équipements et Matériel Télécom" 
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40 z-[1]" />
      
      {/* Radial Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2DD4BF]/20 via-transparent to-transparent z-[1]" />

      {/* Bottom fade to white */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-in fade-in duration-700">
            <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
            <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Matériel & Équipements</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white mb-6 leading-tight">
            Des équipements <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
              Haute Performance
            </span>
          </h1>
          
          <p className="text-xl text-white/70 leading-relaxed max-w-2xl font-sans">
            Optimisez votre infrastructure avec nos solutions matérielles de pointe, 
            sélectionnées auprès des meilleurs constructeurs mondiaux.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EquipementsHero;
