import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import heroImg from "../assets/pages/telephonie-overview/hero.jpg";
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

      {/* Section Services - Design en Cartes Modernes */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-6 leading-tight">
                Une infrastructure <br />
                <span className="text-primary">sans limites.</span>
              </h2>
              <p className="text-lg text-slate-500">
                Oubliez les contraintes techniques. T-LINK CALL s'adapte à votre croissance et à vos besoins spécifiques.
              </p>
            </div>
            <div className="hidden md:block pb-2">
              <div className="w-20 h-20 rounded-full border border-slate-200 flex items-center justify-center animate-spin-slow">
                <LayoutGrid className="text-primary h-8 w-8" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceBox 
              icon={<Server />}
              title="CTI Avancé"
              description="Couplage Informatique-Téléphonie pour une synchronisation parfaite avec vos outils métiers."
              color="bg-blue-500"
            />
            <ServiceBox 
              icon={<Cloud />}
              title="Cloud Native"
              description="Une infrastructure hébergée ultra-sécurisée accessible partout dans le monde."
              color="bg-primary"
            />
            <ServiceBox 
              icon={<Headset />}
              title="Télé-secrétariat"
              description="Externalisez votre accueil avec élégance et professionnalisme via nos services partenaires."
              color="bg-accent"
            />
          </div>
        </div>
      </section>

      {/* Section Fonctionnalités - Bento Grid Style */}
      <section className="py-32 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-6">Fonctionnalités Clés</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
            <BentoItem 
              className="lg:col-span-2 lg:row-span-2"
              title="Remontée de fiche CRM"
              description="Anticipez les besoins de vos clients avant même de décrocher. T-LINK CALL affiche instantanément l'historique de l'appelant."
              icon={<Users className="h-10 w-10" />}
              image="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
            />
            <BentoItem 
              title="Click to Call"
              description="Un clic suffit pour lancer vos appels depuis votre navigateur."
              icon={<Zap />}
              bg="bg-accent/10"
            />
            <BentoItem 
              title="Statistiques Live"
              description="Tableaux de bord en temps réel pour piloter vos flux."
              icon={<BarChart3 />}
              bg="bg-primary/10"
            />
            <BentoItem 
              className="lg:col-span-2"
              title="Gestion de Présence"
              description="Visualisez la disponibilité de vos équipes en un coup d'œil pour des transferts fluides."
              icon={<Monitor />}
              horizontal
            />
          </div>
        </div>
      </section>

      {/* Section CTA - Impactant */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="relative bg-[#0A0F1D] rounded-[4rem] p-12 md:p-24 overflow-hidden group">
            <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/10 -skew-x-12 translate-x-1/2 group-hover:translate-x-1/3 transition-transform duration-1000" />
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8">
                Prêt à passer au <br />
                <span className="text-accent italic font-serif">niveau supérieur ?</span>
              </h2>
              <p className="text-xl text-white/60 mb-12">
                Rejoignez les entreprises qui font confiance à T-LINK pour leur relation client. Nos experts vous accompagnent de A à Z.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/contact" className="bg-primary text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-accent transition-all shadow-xl shadow-primary/20">
                  Démarrer maintenant
                </Link>
                <div className="flex items-center gap-4 py-2">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <PhoneCall className="text-white h-5 w-5" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm opacity-50 uppercase font-black tracking-widest">Appelez-nous</div>
                    <div className="text-xl font-bold">01 02 03 04 05</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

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

function ServiceBox({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="group relative p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-transparent hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-500">
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
        {React.cloneElement(icon as React.ReactElement, { size: 28 })}
      </div>
      <h3 className="text-2xl font-black text-slate-900 mb-4">{title}</h3>
      <p className="text-slate-500 leading-relaxed mb-8">{description}</p>
      <div className="w-12 h-1.5 bg-slate-200 rounded-full group-hover:w-full group-hover:bg-primary transition-all duration-500" />
    </div>
  );
}

function BentoItem({ title, description, icon, className = "", image, bg = "bg-white/5", horizontal = false }: any) {
  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] border border-white/10 ${bg} group p-8 ${className} flex flex-col justify-between`}>
      {image && (
        <div className="absolute inset-0 z-0">
          <img src={image} className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" alt={title} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>
      )}
      <div className="relative z-10">
        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-6">
          {icon}
        </div>
        <h3 className="text-2xl font-black mb-3">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default CentreAppel;
