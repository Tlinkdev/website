import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CustomizableOffers = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0f172a] via-[#020617] to-[#0f172a] relative overflow-hidden -mt-[1px]">
      {/* Background Elements for continuity */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#2563EB,transparent)] opacity-10" />
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2563EB]/5 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Tag/Badge */}
            <span className="inline-block px-4 py-1.5 mb-8 text-sm font-medium tracking-wider text-[#2dd4bf] uppercase bg-[#2dd4bf]/10 rounded-full border border-[#2dd4bf]/20">
              Flexibilité Totale
            </span>

            {/* Main Heading */}
            <h2 className="text-[3rem] md:text-[4.5rem] font-bold font-display text-white mb-8 leading-[1.1] tracking-tight">
              Des Offres <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#2dd4bf]">Sur Mesure</span>
            </h2>
            
            {/* Subtitle / Description */}
            <p className="text-xl md:text-2xl leading-relaxed text-slate-400 max-w-2xl mx-auto mb-12 font-light">
              T-linK propose un catalogue d'offres assemblables, conçues avec et pour nos clients. 
              Elles répondent aux exigences de qualité et de robustesse requises par votre activité.
            </p>
            
            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20"></div>
              <div className="w-2 h-2 rounded-full bg-[#2dd4bf]"></div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20"></div>
            </div>
            
            {/* Call to Action Button */}
            <div className="mt-8">
              <Link 
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#2563EB] to-[#1e40af] text-white px-10 py-5 rounded-[2rem] font-bold text-lg hover:shadow-[0_0_40px_-5px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 group border border-white/10" 
                to="/offres"
              >
                Explorer nos offres
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomizableOffers;