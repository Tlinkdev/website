import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Smile, Users } from 'lucide-react';

const StatisticsCounter: React.FC = () => {
  const stats = [
    {
      value: "1",
      label: "FORMATEUR",
      icon: <GraduationCap />,
      color: "from-blue-400 to-blue-600",
      size: "w-48 h-48 md:w-56 md:h-56",
      delay: 0,
      initialPos: { x: -150, y: -50 }
    },
    {
      value: "2",
      label: "MODULES",
      icon: <Building2 />,
      color: "from-cyan-400 to-blue-500",
      size: "w-40 h-40 md:w-48 md:h-48",
      delay: 0.2,
      initialPos: { x: 150, y: -100 }
    },
    {
      value: "15",
      label: "CLIENTS",
      icon: <Smile />,
      color: "from-indigo-400 to-blue-600",
      size: "w-52 h-52 md:w-60 md:h-60",
      delay: 0.4,
      initialPos: { x: -100, y: 120 }
    },
    {
      value: "8",
      label: "PARTENAIRES",
      icon: <Users />,
      color: "from-blue-500 to-cyan-600",
      size: "w-36 h-36 md:w-44 md:h-44",
      delay: 0.6,
      initialPos: { x: 180, y: 80 }
    },
  ];

  return (
    <section className="relative bg-[#001B3D] py-32 overflow-hidden min-h-[600px] flex items-center justify-center">
      {/* Background elements for depth */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-blue-400 font-bold tracking-widest text-sm uppercase mb-3"
          >
            Chiffres Clés
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            Notre impact en chiffres
          </motion.h3>
        </div>

        {/* Dynamic Bubble Container */}
        <div className="relative h-[400px] w-full max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ 
                opacity: 0, 
                scale: 0.5,
                x: stat.initialPos.x,
                y: stat.initialPos.y
              }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
              }}
              animate={{
                x: [stat.initialPos.x, stat.initialPos.x + 20, stat.initialPos.x - 20, stat.initialPos.x],
                y: [stat.initialPos.y, stat.initialPos.y - 30, stat.initialPos.y + 10, stat.initialPos.y],
              }}
              transition={{
                duration: 8 + index * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: stat.delay
              }}
              whileHover={{ scale: 1.1, rotate: 5, zIndex: 50 }}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${stat.size} flex flex-col items-center justify-center cursor-pointer group`}
            >
              {/* 3D Sphere Body */}
              <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${stat.color} opacity-20 blur-sm group-hover:opacity-40 transition-opacity duration-500`} />
              <div className="absolute inset-0 rounded-full border border-white/20 backdrop-blur-md shadow-[inset_0_0_40px_rgba(255,255,255,0.2),0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
                {/* Shine effect */}
                <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
              </div>

              {/* Content */}
              <div className="relative z-10 text-center flex flex-col items-center">
                <div className="text-white/40 mb-2 group-hover:text-white/80 transition-colors duration-300">
                  {React.cloneElement(stat.icon as React.ReactElement, { size: 32 })}
                </div>
                <motion.span 
                  className="text-4xl md:text-5xl font-black text-white block leading-none drop-shadow-lg"
                >
                  {stat.value}
                </motion.span>
                <span className="text-[10px] md:text-xs font-bold text-blue-200 uppercase tracking-widest mt-2 px-4 opacity-70 group-hover:opacity-100 transition-opacity">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsCounter;
