import React from 'react';
import { Cpu, Zap, Lightbulb } from 'lucide-react';

const AdnSociete: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-blue/10 rounded-[2.5rem] blur-2xl"></div>
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/societe-1.jpg"
                alt="Notre ADN technique"
                className="relative rounded-[2rem] shadow-2xl w-full object-cover h-[500px]"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-navy mb-8">
              Une expertise technique <br />
              <span className="text-primary-blue">au cœur de notre ADN</span>
            </h2>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              Depuis sa création, T-Link a placé l'expertise technique au centre de sa stratégie. Nous avons compris très tôt que la qualité de la connexion et la fiabilité des services seraient les piliers du développement des entreprises de demain.
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: Cpu,
                  title: "Innovation constante",
                  desc: "Nos équipes investissent chaque année pour vous offrir des technologies à la pointe de l'évolution."
                },
                {
                  icon: Zap,
                  title: "Agilité opérationnelle",
                  desc: "Une structure à taille humaine qui nous permet de réagir vite à vos besoins spécifiques."
                },
                {
                  icon: Lightbulb,
                  title: "Vision métier",
                  desc: "Nous ne vendons pas que de la technologie, nous apportons des solutions à vos enjeux business."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 text-primary-blue">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-deep-navy mb-2">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdnSociete;