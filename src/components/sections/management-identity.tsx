import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Shield, Zap, Sparkles } from 'lucide-react';

/**
 * ManagementIdentity component
 * A premium, dynamic section emphasizing unique management tools with glassmorphism and animations.
 */
const ManagementIdentity = () => {
  return (
    <section className="py-24 md:py-32 bg-[#020617] relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#2DD4BF]/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{
            backgroundImage: `radial-gradient(#2DD4BF 0.5px, transparent 0.5px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/20 text-[#2DD4BF] text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Personnalisation & Outils</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Pour un accueil qui vous ressemble,{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2DD4BF] to-blue-400 italic">
                votre gestion doit être unique
              </span>
            </h2>

            <p className="font-sans text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
              Nous entendons souvent parler de la manière dont est géré votre dossier télécom. 
              Pour une meilleure gestion il est nécessaire de vous mettre à disposition des outils 
              collaboratifs qui nous donnerons les clefs pour répondre de la meilleure manière à vos demandes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Users2, title: "Collaboratif", desc: "Des outils pensés pour vos équipes" },
                { icon: Shield, title: "Sécurisé", desc: "Vos données sont protégées" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#2DD4BF]/30 transition-colors group">
                  <div className="p-2 rounded-lg bg-[#2DD4BF]/10 text-[#2DD4BF] group-hover:scale-110 transition-transform">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative w-full lg:w-auto"
          >
            <div className="relative aspect-square max-w-[500px] mx-auto">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2DD4BF]/20 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border border-[#2DD4BF]/10" />
              
              {/* Center "Tool" representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-[#2DD4BF]/20 to-blue-500/20 rounded-3xl rotate-12 blur-2xl animate-pulse" />
                <div className="absolute w-48 h-48 bg-slate-900 border border-[#2DD4BF]/30 rounded-2xl backdrop-blur-xl flex items-center justify-center shadow-2xl overflow-hidden group hover:border-[#2DD4BF] transition-colors duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2DD4BF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Zap className="w-20 h-20 text-[#2DD4BF] animate-float" />
                </div>
              </div>

              {/* Floating nodes */}
              <div className="absolute top-10 right-10 w-16 h-16 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center animate-float [animation-delay:1s]">
                <div className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
              </div>
              <div className="absolute bottom-20 left-0 w-20 h-20 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center animate-float [animation-delay:2s]">
                <div className="w-8 h-1 bg-[#2DD4BF]/40 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom separator */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
    </section>
  );
};

export default ManagementIdentity;