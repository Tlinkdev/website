import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  BarChart3, 
  Headset, 
  Settings, 
  Users, 
  Zap,
  Globe,
  Monitor,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
  Clock,
  PhoneCall,
  Laptop,
  Server,
  Cloud,
  LayoutGrid
} from "lucide-react";

function StatCard({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) {
  return (
    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl hover:bg-white/10 transition-colors">
      <div className="text-primary mb-3">
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      <div className="text-3xl font-black text-white mb-1">{value}</div>
      <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{label}</div>
    </div>
  );
}

const feature = {
  CyberCard: ({ icon, title, description, tag }: { icon: React.ReactNode, title: string, description: string, tag: string }) => (
    <div className="group relative p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] transition-all duration-500 overflow-hidden">
      <div className="absolute top-0 right-0 p-6 text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 transition-opacity">
        {tag}
      </div>
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary mb-10 group-hover:scale-110 transition-transform duration-500">
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
      
      <div className="mt-10 flex items-center text-white/40 group-hover:text-primary transition-colors text-xs font-black uppercase tracking-widest gap-2">
        En savoir plus <ArrowUpRight size={14} />
      </div>
      
      {/* Glow Effect */}
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/10 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
};

function FeatureRow({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="group flex items-start gap-8 py-8 border-b border-slate-100 hover:border-primary transition-colors cursor-default">
      <span className="text-slate-200 font-display font-black text-4xl group-hover:text-primary transition-colors leading-none">{number}</span>
      <div>
        <h4 className="text-xl font-black text-slate-900 mb-1">{title}</h4>
        <p className="text-slate-500 text-sm">{desc}</p>
      </div>
    </div>
  );
}

export function CentreAppel() {
  return (
    <Layout>
      {/* Hero Section - Nouveau Design Immersif */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0A0F1D]">
        {/* Cercles de fond décoratifs */}
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[5%] right-[-5%] w-[30%] h-[30%] bg-accent/20 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span className="text-xs font-bold text-white/90 uppercase tracking-[0.2em]">Solution Nouvelle Génération</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1]">
                L'excellence du <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x">
                  Centre d'Appel
                </span>
              </h1>
              
              <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                Propulsez votre service client dans une nouvelle dimension avec <span className="text-white font-bold">T-LINK CALL</span>. Une plateforme intelligente, modulaire et ultra-performante.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact" className="px-8 py-4 bg-primary text-slate-900 rounded-2xl font-black hover:bg-accent transition-all hover:scale-105 shadow-lg shadow-primary/25">
                  Lancer mon projet
                </Link>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0A0F1D] overflow-hidden bg-slate-800">
                      <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-[#0A0F1D] bg-slate-800 flex items-center justify-center text-[10px] text-white font-bold">
                    +500
                  </div>
                </div>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 p-8 rounded-[40px] border border-white/10 backdrop-blur-xl shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <StatCard icon={<Clock />} value="99.9%" label="Disponibilité" />
                  <StatCard icon={<Zap />} value="-40%" label="Temps d'attente" />
                  <div className="col-span-2 bg-white/5 p-6 rounded-3xl border border-white/5">
                    <div className="flex justify-between items-end mb-4">
                      <div className="text-sm font-bold text-white/60">Taux de résolution</div>
                      <div className="text-2xl font-black text-accent">94%</div>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-[94%]" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Éléments flottants */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-3xl rotate-12 -z-10 animate-bounce-slow" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Section Services - Design Futuriste & Interactif */}
      <section className="py-32 bg-[#0A0F1D] relative overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-24">
            <div className="text-primary font-black uppercase tracking-[0.3em] text-sm mb-4">Infrastructure Mondiale</div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8">
              Une technologie <span className="text-primary tracking-tighter">sans compromis</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-lg">
              Une architecture hybride qui fusionne la puissance du hardware et la flexibilité du cloud pour une fiabilité infaillible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <feature.CyberCard 
              icon={<Server />}
              title="CTI Avancé"
              description="Couplage Informatique-Téléphonie pour une synchronisation parfaite avec vos outils métiers (Salesforce, Zendesk, Hubspot)."
              tag="Synchronisation"
            />
            <feature.CyberCard 
              icon={<Cloud />}
              title="Full Cloud"
              description="Déployez vos agents en quelques minutes, n'importe où dans le monde, sans infrastructure physique locale."
              tag="Mobilité"
            />
            <feature.CyberCard 
              icon={<Headset />}
              title="Conciergerie"
              description="Externalisez votre accueil avec élégance via nos pôles de télé-secrétariat haut de gamme basés en France."
              tag="Premium"
            />
          </div>
        </div>
      </section>

      {/* Section Fonctionnalités - High-Tech Flow */}
      <section className="py-40 bg-white group">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-primary font-black text-xl flex items-center gap-3">
                  <div className="w-10 h-[2px] bg-primary" />
                  Performance Analytique
                </h3>
                <h2 className="text-5xl md:text-7xl font-display font-black text-slate-900 leading-[0.9]">
                  L'intelligence <br />au service de <br />vos appels.
                </h2>
              </div>

              <div className="grid gap-8">
                <FeatureRow 
                  number="01"
                  title="Remontée CRM"
                  desc="Identifiez vos clients avant même de décrocher grâce à l'intégration profonde."
                />
                <FeatureRow 
                  number="02"
                  title="Supervision Live"
                  desc="Pilotez vos flux d'appels et coachez vos agents en temps réel depuis votre Dashboard."
                />
                <FeatureRow 
                  number="03"
                  title="Post-Appel IA"
                  desc="Transcription automatique et analyse de sentiment pour chaque interaction."
                />
              </div>
            </div>

            <div className="relative p-8 lg:p-16 bg-slate-50 rounded-[4rem] border border-slate-100 overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-[100%] z-0" />
               <div className="relative z-10 space-y-8">
                  <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-black">JS</div>
                      <div>
                        <div className="font-black text-slate-900 leading-none">Jean-Sébastien</div>
                        <div className="text-xs text-slate-400 font-bold">Appel entrant • Support VIP</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 bg-slate-100 rounded-full w-full" />
                      <div className="h-2 bg-slate-100 rounded-full w-3/4" />
                      <div className="pt-4 flex justify-between">
                        <div className="text-[10px] font-black uppercase text-primary">Contrat Platinum</div>
                        <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Délai: 04s</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0A0F1D] p-8 rounded-3xl shadow-2xl transform translate-x-8 -rotate-2 group-hover:translate-x-0 transition-transform duration-700">
                    <div className="flex justify-between items-center mb-6">
                       <span className="text-white font-black text-sm">Dashboard Supervision</span>
                       <div className="flex gap-1">
                          <div className="w-1 h-3 bg-primary animate-pulse" />
                          <div className="w-1 h-5 bg-primary animate-pulse delay-75" />
                          <div className="w-1 h-2 bg-primary animate-pulse delay-150" />
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Temps moyen</div>
                       <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest text-right italic">En direct</div>
                       <div className="text-3xl font-black text-white col-span-2">02:45 <span className="text-accent text-sm underline select-none mx-2">min</span></div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA - Minimalist & High Contrast */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="bg-primary pt-24 pb-32 px-8 rounded-t-[4rem] text-center">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-5xl md:text-8xl font-display font-black text-slate-900 leading-[0.9]">
                Rejoignez le <br />futur du call.
              </h2>
              <p className="text-2xl text-slate-900/60 font-medium">
                Installation rapide. Performance immédiate. Satisfaction garantie.
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center gap-8 pt-6">
                <Link to="/contact" className="px-12 py-6 bg-slate-900 text-white rounded-2xl font-black text-xl hover:scale-105 transition-transform hover:shadow-2xl shadow-slate-900/40">
                  Parler à un expert
                </Link>
                <div className="text-slate-900">
                   <div className="text-xs font-black uppercase tracking-widest opacity-50 mb-1">Assistance prioritaire</div>
                   <div className="text-3xl font-black">01 02 03 04 05</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default CentreAppel;
