import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Network, Globe, Cpu, Headphones } from 'lucide-react';
import { Globe3D } from '../ui/globe-3d';

const TechnicalExpertise = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const bentoItems = [
    {
      title: "ADN Technique",
      description: "Depuis notre création, la qualité de l'expérience de connexion est au cœur de notre développement. Nos équipes innovent sans cesse pour anticiper vos besoins.",
      icon: <Cpu className="h-6 w-6 text-[#2dd4bf]" />,
      className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-white/10 shadow-2xl",
      customContent: (
        <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity">
          <React.Suspense fallback={<div className="h-full w-full bg-[#1e293b]" />}>
            <Globe3D className="h-full w-full" />
          </React.Suspense>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
        </div>
      )
    },
    {
      title: "Performance Réseau",
      description: "Une infrastructure robuste et redondante assurant une disponibilité de 99.9%.",
      icon: <Zap className="h-6 w-6 text-blue-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10"
    },
    {
      title: "Sécurité Maximale",
      description: "Protection avancée de vos données et flux de communication.",
      icon: <Shield className="h-6 w-6 text-emerald-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10"
    },
    {
      title: "Support Dédié",
      description: "Des experts basés en France disponibles pour vous accompagner 24/7.",
      icon: <Headphones className="h-6 w-6 text-purple-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10"
    },
    {
      title: "Couverture Nationale",
      description: "Déploiement fibre et 4G/5G sur l'ensemble du territoire français.",
      icon: <Globe className="h-6 w-6 text-sky-400" />,
      className: "md:col-span-1 md:row-span-1 bg-white/[0.03] backdrop-blur-md border-white/10"
    }
  ];

  return (
    <section className="py-24 bg-[#0f172a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#2dd4bf]/50 to-transparent" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2563eb]/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#2dd4bf]/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-[#2dd4bf] text-sm font-bold uppercase tracking-[0.2em] mb-4"
          >
            <Network className="h-4 w-4" />
            Ingénierie Réseau
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[2.5rem] md:text-[3.5rem] font-display font-bold text-white mb-6 leading-[1.1] tracking-tight"
          >
            Une Expertise Technique <span className="text-[#2dd4bf]">Inégalée</span>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
        >
            {bentoItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`relative overflow-hidden p-8 rounded-[2rem] border transition-all duration-300 group ${item.className}`}
              >
                {item.customContent ? (
                  item.customContent
                ) : item.image ? (
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
                  </div>
                ) : null}
                
                <div className="relative z-10 h-full flex flex-col">

                <div className="mb-6 p-3 bg-white/5 rounded-2xl w-fit border border-white/10 group-hover:border-[#2dd4bf]/50 group-hover:bg-[#2dd4bf]/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-[#2dd4bf] transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm md:text-base leading-relaxed mt-auto">
                  {item.description}
                </p>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalExpertise;
