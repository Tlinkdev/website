import React from 'react';
import { Shield, Zap, Network, Globe, Cpu, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const TechnicalExpertise = () => {
  const bentoItems = [
    {
      title: "ADN Technique",
      description: "Depuis notre création, la qualité de l'expérience de connexion est au cœur de notre développement. Nos équipes innovent sans cesse pour anticiper vos besoins.",
      icon: <Cpu className="h-8 w-8 text-[#2dd4bf]" />,
      className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-[#1e293b]/50 to-[#0f172a]/80 border-white/10 shadow-2xl backdrop-blur-sm",
      delay: 0.1
    },
    {
      title: "Performance Réseau",
      description: "Une infrastructure robuste et redondante assurant une disponibilité de 99.9%.",
      icon: <Zap className="h-6 w-6 text-blue-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10 hover:bg-blue-500/5",
      delay: 0.2
    },
    {
      title: "Sécurité Maximale",
      description: "Protection avancée de vos données et flux de communication.",
      icon: <Shield className="h-6 w-6 text-emerald-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10 hover:bg-emerald-500/5",
      delay: 0.3
    },
    {
      title: "Support Dédié",
      description: "Des experts basés en France disponibles pour vous accompagner 24/7.",
      icon: <Headphones className="h-6 w-6 text-purple-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10 hover:bg-purple-500/5",
      delay: 0.4
    },
    {
      title: "Couverture Nationale",
      description: "Déploiement fibre et 4G/5G sur l'ensemble du territoire français.",
      icon: <Globe className="h-6 w-6 text-sky-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10 hover:bg-sky-500/5",
      delay: 0.5
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-[#020617] to-[#0f172a] relative overflow-hidden -mt-[1px]">
      {/* Top Transition from previous section */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent opacity-100 z-20 pointer-events-none" />

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#1e293b,transparent)] opacity-50" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#2dd4bf]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-20"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-[#2dd4bf] uppercase bg-[#2dd4bf]/10 rounded-full border border-[#2dd4bf]/20">
            Expertise & Innovation
          </span>
          <h2 className="text-[2.5rem] md:text-[4rem] font-display font-bold text-white mb-6 leading-[1.05] tracking-tight">
            Une Maîtrise Technique <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2dd4bf] via-blue-400 to-[#2dd4bf] animate-gradient-x">
              Sans Compromis
            </span>
          </h2>
            <p className="text-slate-200 text-lg md:text-xl max-w-2xl leading-relaxed">
              Nous concevons des architectures réseaux robustes pour les entreprises les plus exigeantes, 
              en alliant performance brute et sécurité absolue.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item.delay }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden p-10 rounded-[2.5rem] border transition-all duration-500 ${item.className}`}
            >
              {/* Card Glow Effect on Hover */}
              <div className="absolute -inset-px bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="mb-8 p-4 bg-white/5 rounded-[1.25rem] w-fit border border-white/10 group-hover:border-[#2dd4bf]/50 group-hover:bg-[#2dd4bf]/10 transition-all duration-300 group-hover:scale-110 shadow-inner">
                  {item.icon}
                </div>
                
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 group-hover:text-[#2dd4bf] transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-300 text-base md:text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                    {item.description}
                  </p>

                {/* Decorative element for the main card */}
                {index === 0 && (
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Cpu className="w-32 h-32 text-[#2dd4bf]" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalExpertise;

