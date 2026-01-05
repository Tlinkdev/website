import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Shield, Zap, Sparkles, Layout, Settings } from 'lucide-react';

/**
 * ManagementIdentity component
 * A premium, dynamic section emphasizing unique management tools with glassmorphism and animations.
 */
const ManagementIdentity = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0F172A] relative overflow-hidden -mt-[1px]">
      {/* Subtle bottom gradient fade for smooth transition */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background/50 to-transparent pointer-events-none z-[1]" />

      {/* Premium Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Mesh Gradients - Floating Halos */}
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/15 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-[20%] -right-[5%] w-[40%] h-[40%] bg-teal-500/10 blur-[100px] rounded-full" />
        <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[40%] bg-indigo-600/10 blur-[130px] rounded-full" />
        
        {/* Subtle Geometric Grid */}
        <div 
          className="absolute inset-0 opacity-[0.05]" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '48px 48px'
          }}
        />
        
        {/* Scanning Line Effect */}
        <motion.div 
          animate={{ y: ['0%', '100%', '0%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#2DD4BF]/20 to-transparent opacity-20"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-2xl text-center lg:text-left relative z-20"
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#2DD4BF] text-xs md:sm font-medium mb-8 backdrop-blur-sm shadow-xl"
            >
              <Sparkles className="w-4 h-4" />
              <span className="tracking-wider uppercase">Innovation & Expérience</span>
            </motion.div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Un accueil <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">sur-mesure</span>,{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2DD4BF] via-blue-400 to-indigo-400 block mt-2 drop-shadow-sm">
                une gestion d'exception.
              </span>
            </h2>

            <p className="font-sans text-lg md:text-xl text-slate-300 leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0">
              Nous réinventons la gestion de votre infrastructure télécom. Accédez à des outils collaboratifs 
              intuitifs pour une réactivité sans précédent et une vision claire de vos flux.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { 
                  icon: Users2, 
                  title: "Collaboratif", 
                  desc: "Partagez la vision avec vos équipes en temps réel.",
                  color: "from-[#2DD4BF]/20 to-blue-500/20"
                },
                { 
                  icon: Shield, 
                  title: "Souverain", 
                  desc: "Sécurité maximale et hébergement local de vos données.",
                  color: "from-blue-500/20 to-indigo-500/20"
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  whileHover={{ y: -5 }}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2DD4BF]/50 transition-all duration-300 cursor-default overflow-hidden"
                >
                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#2DD4BF] mb-4 group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-[#2DD4BF]/30">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-200 transition-colors">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Element - 3D Mockup Simulation */}
          <motion.div 
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex-1 relative w-full max-w-[500px] lg:max-w-none aspect-square lg:aspect-auto h-[400px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80%] h-[80%] bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute inset-0 border border-[#2DD4BF]/10 rounded-full animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-12 border border-white/5 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            </div>

            {/* Central Glass Element (Simulating an Interface) */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 1, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-[280px] md:w-[380px] h-[350px] md:h-[480px] bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_0_80px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col p-6 group hover:border-[#2DD4BF]/30 transition-colors duration-500"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
                <div className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Dashboard v2.0</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="h-20 rounded-2xl bg-gradient-to-r from-[#2DD4BF]/10 to-transparent border border-white/5 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/20 flex items-center justify-center">
                    <Layout className="w-5 h-5 text-[#2DD4BF]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-24 bg-white/20 rounded-full mb-2" />
                    <div className="h-1.5 w-32 bg-white/10 rounded-full" />
                  </div>
                </div>
                <div className="h-20 rounded-2xl bg-white/5 border border-white/5 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-20 bg-white/20 rounded-full mb-2" />
                    <div className="h-1.5 w-28 bg-white/10 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Big Central Icon with Glow */}
              <div className="mt-auto flex justify-center pb-8">
                <div className="relative group/icon">
                  <div className="absolute inset-0 bg-[#2DD4BF]/40 blur-2xl rounded-full scale-150 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500" />
                  <Zap className="w-16 h-16 md:w-24 md:h-24 text-[#2DD4BF] relative z-10 drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
                </div>
              </div>

              {/* Decorative Scanning line on the glass */}
              <motion.div 
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#2DD4BF]/5 to-transparent pointer-events-none"
              />
            </motion.div>

            {/* Floating Side Tags */}
            <motion.div 
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl"
            >
              <span className="text-xs font-bold text-white">Cloud Native</span>
            </motion.div>
            <motion.div 
              animate={{ x: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-4 bottom-1/4 px-4 py-2 bg-[#2DD4BF]/20 backdrop-blur-md border border-[#2DD4BF]/30 rounded-xl shadow-2xl"
            >
              <span className="text-xs font-bold text-[#2DD4BF]">API Rest</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ManagementIdentity;
