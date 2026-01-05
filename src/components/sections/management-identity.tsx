import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Shield, Zap, Sparkles } from 'lucide-react';

/**
 * ManagementIdentity component
 * A premium, dynamic section emphasizing unique management tools with glassmorphism and animations.
 */
const ManagementIdentity = () => {
  return (
    <section className="py-16 md:py-32 bg-[#0F172A] relative overflow-hidden -mt-[1px]">
      {/* Bottom gradient fade for smooth transition to next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none z-[1]" />

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#2DD4BF]/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 rounded-full blur-[80px] md:blur-[120px]" />
        <div 
          className="absolute inset-0 opacity-[0.1]" 
          style={{
            backgroundImage: `radial-gradient(#2DD4BF 0.5px, transparent 0.5px)`,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Content */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 max-w-2xl text-center lg:text-left relative z-20"
              >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/20 text-[#2DD4BF] text-xs md:sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>Personnalisation & Outils</span>
              </motion.div>

                <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 leading-[1.2] lg:leading-[1.1] tracking-tight drop-shadow-2xl">
                  Pour un accueil qui vous ressemble,{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2DD4BF] to-blue-400 italic block mt-2">
                    votre gestion doit être unique
                  </span>
                </h2>

                <p className="font-sans text-lg md:text-xl text-slate-100 leading-relaxed mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0 drop-shadow-md">
                  Nous entendons souvent parler de la manière dont est géré votre dossier télécom. 
                  Pour une meilleure gestion il est nécessaire de vous mettre à disposition des outils 
                  collaboratifs qui nous donnerons les clefs pour répondre de la meilleure manière à vos demandes.
                </p>

              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {[
                  { icon: Users2, title: "Collaboratif", desc: "Des outils pensés pour vos équipes", aria: "Outils collaboratifs pour les équipes" },
                  { icon: Shield, title: "Sécurisé", desc: "Vos données sont protégées", aria: "Sécurité et protection des données" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      show: { opacity: 1, x: 0 }
                    }}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center sm:items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#2DD4BF]/30 transition-all group text-left cursor-pointer"
                    role="button"
                    aria-label={item.aria}
                  >
                    <div className="shrink-0 p-2 rounded-lg bg-[#2DD4BF]/10 text-[#2DD4BF] group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5" />
                    </div>
                      <div>
                        <h4 className="text-white font-semibold mb-0.5 md:mb-1">{item.title}</h4>
                        <p className="text-slate-100 text-sm md:text-base">{item.desc}</p>
                      </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

          {/* Visual Element - Acts as background on mobile, side element on desktop */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute lg:relative inset-0 lg:inset-auto lg:flex-1 flex items-center justify-center lg:justify-end opacity-[0.08] lg:opacity-100 pointer-events-none lg:pointer-events-auto lg:order-last overflow-hidden lg:overflow-visible"
            >
            <div className="relative aspect-square w-full max-w-[450px] md:max-w-[550px] lg:max-w-none lg:w-full scale-150 lg:scale-100 transition-transform duration-1000">
              {/* Decorative rings with different speeds */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2DD4BF]/20 animate-[spin_50s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border border-[#2DD4BF]/10 animate-[spin_40s_linear_infinite_reverse]" />
              <div className="absolute inset-16 rounded-full border border-dashed border-blue-500/10 animate-[spin_30s_linear_infinite]" />
              
              {/* Center "Tool" representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-[#2DD4BF]/20 to-blue-500/20 rounded-3xl rotate-12 blur-xl md:blur-3xl animate-pulse" />
                <motion.div 
                  animate={{ 
                    rotate: [12, 15, 12],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute w-32 h-32 md:w-48 md:h-48 bg-slate-900/80 border border-[#2DD4BF]/30 rounded-2xl backdrop-blur-2xl flex items-center justify-center shadow-[0_0_50px_rgba(45,212,191,0.2)] overflow-hidden group hover:border-[#2DD4BF] transition-colors duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2DD4BF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Zap className="w-12 h-12 md:w-20 md:h-20 text-[#2DD4BF] animate-float drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
                </motion.div>
              </div>

              {/* Floating nodes with improved animations */}
              <motion.div 
                animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 md:top-14 md:right-14 w-12 h-12 md:w-16 md:h-16 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center shadow-xl"
              >
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#2DD4BF] shadow-[0_0_10px_#2DD4BF]" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-4 md:bottom-28 md:left-8 w-16 h-16 md:w-20 md:h-20 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center shadow-xl"
              >
                <div className="w-6 h-0.5 md:w-8 md:h-1 bg-[#2DD4BF]/40 rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ManagementIdentity;