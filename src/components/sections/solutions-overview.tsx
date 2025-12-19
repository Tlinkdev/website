import React from 'react';
import { Server, ArrowRight } from 'lucide-react';

const SolutionsOverview = () => {
  return (
    <section className="py-24 bg-muted/20 relative overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
      
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Illustration Column - Left on Desktop */}
          <div className="order-2 lg:order-1 relative">
            {/* Soft background glow for the image */}
            <div className="absolute -inset-10 bg-primary/10 rounded-full blur-3xl opacity-40"></div>
            
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/telecom-illustration-CwsPpRHn-2.png" 
              alt="Solutions de télécommunications T-Link" 
              className="w-full max-w-lg mx-auto animate-float relative z-10 drop-shadow-2xl"
            />
          </div>

          {/* Text Content Column - Right on Desktop */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              <Server className="h-4 w-4" />
              Nos Solutions
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Solutions de Télécommunications <span className="text-primary">Sur Mesure</span>
            </h2>
            
            <div className="space-y-6 max-w-xl">
              <p className="text-muted-foreground text-lg leading-relaxed">
                T-linK accompagne tous les professionnels sur l'ensemble de leurs projets de télécommunications : téléphonie fixe et mobile, VoIP, Fibre optique, Firewall et Matériel Téléphonique.
              </p>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Vous disposez d'un guichet unique — T-linK prend absolument tout en charge, vous n'avez pas à vous soucier de la gestion de votre réseau.
              </p>
            </div>

            <div className="mt-10">
              <a 
                href="/solutions" 
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20 group"
              >
                Voir nos solutions
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsOverview;
