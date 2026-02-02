import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Smile, Users, Clock, Settings, LifeBuoy, Bell } from 'lucide-react';

const FormationInfoStats: React.FC = () => {
  const stats = [
    {
      value: "1",
      label: "FORMATEUR",
      icon: <Clock />,
      color: "from-blue-500 to-blue-700",
      size: "w-44 h-44 md:w-52 md:h-52",
      delay: 0,
      initialPos: { x: -180, y: -40 }
    },
    {
      value: "2",
      label: "MODULES",
      icon: <Settings />,
      color: "from-indigo-500 to-purple-600",
      size: "w-36 h-36 md:w-44 md:h-44",
      delay: 0.2,
      initialPos: { x: 140, y: -120 }
    },
    {
      value: "15",
      label: "CLIENTS",
      icon: <LifeBuoy />,
      color: "from-cyan-500 to-blue-600",
      size: "w-48 h-48 md:w-56 md:h-56",
      delay: 0.4,
      initialPos: { x: -120, y: 100 }
    },
    {
      value: "8",
      label: "PARTENAIRES",
      icon: <Bell />,
      color: "from-blue-400 to-indigo-500",
      size: "w-32 h-32 md:w-40 md:h-40",
      delay: 0.6,
      initialPos: { x: 190, y: 60 }
    },
  ];

  return (
    <section className="flex flex-col bg-[#001B3D] overflow-hidden">
      {/* Top Blue Text Section */}
      <div className="bg-[#1E7DCB] py-12 px-6 relative z-10 shadow-lg">
        <div className="container mx-auto max-w-6xl">
          <p className="text-white text-sm md:text-base leading-relaxed text-justify opacity-90">
            Les formations professionnelles sont une opportunité précieuse pour acquérir de nouvelles compétences et se perfectionner dans un domaine spécifique. Elles offrent aux individus la possibilité d'élargir leurs connaissances, d'améliorer leur employabilité et d'ouvrir de nouvelles perspectives de carrière...
          </p>
        </div>
      </div>

      {/* Dynamic Stats Container */}
      <div className="relative py-32 min-h-[600px] flex items-center justify-center bg-gradient-to-b from-[#001B3D] to-[#001229]">
        {/* Background elements for depth */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-white/40 font-bold tracking-[0.3em] text-xs uppercase mb-4">QUELQUES CHIFFRES</h2>
            <h3 className="text-3xl md:text-5xl font-black text-white">T-LINK NETWORK</h3>
          </div>

          <div className="relative h-[450px] w-full max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                animate={{
                  x: [stat.initialPos.x, stat.initialPos.x + 15, stat.initialPos.x - 15, stat.initialPos.x],
                  y: [stat.initialPos.y, stat.initialPos.y - 20, stat.initialPos.y + 15, stat.initialPos.y],
                }}
                transition={{
                  duration: 10 + index * 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: stat.delay
                }}
                whileHover={{ scale: 1.05, zIndex: 50 }}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${stat.size} group cursor-pointer`}
              >
                {/* 3D Glass Sphere */}
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${stat.color} opacity-30 blur-md group-hover:opacity-50 transition-all duration-500`} />
                <div className="absolute inset-0 rounded-full border border-white/30 backdrop-blur-xl shadow-[inset_0_0_30px_rgba(255,255,255,0.2),0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden">
                  <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.4)_0%,transparent_60%)]" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-4">
                  <div className="text-white/30 mb-1 group-hover:text-white/60 transition-colors">
                    {React.cloneElement(stat.icon as React.ReactElement, { size: 28 })}
                  </div>
                  <span className="text-4xl md:text-6xl font-black text-white leading-none tracking-tighter">
                    {stat.value}
                  </span>
                  <p className="text-[10px] md:text-xs font-bold text-blue-200 uppercase tracking-widest mt-2 text-center max-w-[80%] opacity-80 group-hover:opacity-100">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationInfoStats;
