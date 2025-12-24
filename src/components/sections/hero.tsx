import React, { useRef, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBg from '@/assets/home/hero-bg.png';
import { VortexBackground } from '../ui/vortex-background';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax effect for the background
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ 
          backgroundImage: `url(${heroBg})`,
          y: y1,
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
      />
      
      {/* Vortex Background Animation */}
      <Suspense fallback={<div className="absolute inset-0 bg-[#0F172A]/40" />}>
        <VortexBackground />
      </Suspense>
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40" />
      
      {/* Radial Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2563EB]/20 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10 pt-32 lg:pt-40">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
            <span className="text-white/90 text-[14px] font-semibold tracking-wide">Opérateur Télécom B2B</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-[2.75rem] md:text-[4rem] lg:text-[4.5rem] xl:text-[5rem] font-display font-extrabold text-white mb-6 leading-[1.05] tracking-tight"
          >
            VoIP, Fibre, Cloud &
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
              Communication Unifiée
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed font-sans"
          >
            Accompagnez votre entreprise dans sa transition digitale avec un partenaire télécom expert et dédié aux professionnels.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <a 
              href="/offres" 
              className="group inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
            >
                Nos Offres
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/devis" 
              className="inline-flex items-center px-8 py-4 rounded-xl font-semibold border border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 transition-all hover:-translate-y-1"
            >
              Demander un devis
            </a>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pt-10 border-t border-white/10"
          >
            <div className="text-center md:text-left group">
              <div className="text-3xl md:text-[44px] font-display font-bold text-white mb-1 group-hover:text-[#2DD4BF] transition-colors">15+</div>
              <div className="text-white/70 text-[14px] font-medium uppercase tracking-wider">Années d'expertise</div>
            </div>
            <div className="text-center md:text-left group">
              <div className="text-3xl md:text-[44px] font-display font-bold text-white mb-1 group-hover:text-[#2DD4BF] transition-colors">500+</div>
              <div className="text-white/70 text-[14px] font-medium uppercase tracking-wider">Entreprises connectées</div>
            </div>
            <div className="text-center md:text-left group">
              <div className="text-3xl md:text-[44px] font-display font-bold text-white mb-1 group-hover:text-[#2DD4BF] transition-colors">99.9%</div>
              <div className="text-white/70 text-[14px] font-medium uppercase tracking-wider">Disponibilité réseau</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/40 to-transparent" />
    </section>
  );
};

export default Hero;
