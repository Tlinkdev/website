import React from "react";
import hebergeeImg from "../assets/pages/telephonie-unifiee/hero.jpg";
import teamImg from "../assets/services/connectivity.jpg";
import { Layout } from "@/components/layout/Layout";
import { 
  Cloud, 
  Zap, 
  CheckCircle2, 
  Settings, 
  Users, 
  Smartphone, 
  Network,
  ShieldCheck,
  TrendingDown,
  MousePointer2,
  ArrowRight
} from "lucide-react";

export function TelephonieHebergee() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden -mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${hebergeeImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40" />
        
        {/* Radial Glow Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2563EB]/20 via-transparent to-transparent" />

        <div className="container mx-auto px-4 relative z-10 pt-32 lg:pt-40">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-in fade-in duration-700">
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Standard Téléphonique Cloud</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              Téléphonie Hébergée <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">Centrex IP</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Toutes les fonctionnalités d'un vrai standard, entièrement externalisées dans le cloud. Une solution flexible, évolutive et sans investissement lourd.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Demander un devis
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Qu'est-ce que le Centrex ? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <Cloud className="h-4 w-4" />
                Le futur de la téléphonie
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Le Centrex IP, qu'est-ce que c'est ?
              </h2>
              <div className="space-y-6 text-[#64748B] text-lg leading-relaxed">
                <p>
                  Un Centrex IP, également connu sous le nom de téléphonie hébergée ou téléphonie dans le cloud, est tout simplement un autocommutateur déporté, virtualisé chez l'opérateur.
                </p>
                <p>
                  Pour fonctionner, le Centrex n'a besoin que d'un simple accès internet. Grâce à une plateforme robuste et sécurisée, T-LINK maîtrise la gestion de vos appels et de vos services de téléphonie.
                </p>
                <div className="bg-[#F8FAFC] border-l-4 border-[#2563EB] p-8 rounded-r-3xl shadow-sm">
                  <p className="font-medium text-[#0F172A] italic text-xl">
                    "Une solution de téléphonie sur IP clé en main qui s'adapte à votre croissance."
                  </p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2DD4BF]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative bg-[#F8FAFC] p-8 rounded-[3rem] border border-slate-100 shadow-2xl max-w-lg mx-auto overflow-hidden">
                <img 
                  src={teamImg} 
                  alt="Équipe travaillant avec la téléphonie cloud"
                  className="rounded-2xl w-full h-auto object-cover mb-8 shadow-sm"
                />
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <CheckCircle2 className="h-7 w-7 text-[#2DD4BF] mb-3" />
                    <span className="block font-bold text-[#0F172A] text-sm">Zéro PABX</span>
                    <span className="text-xs text-[#64748B]">Pas de matériel</span>
                  </div>
                  <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <CheckCircle2 className="h-7 w-7 text-[#2DD4BF] mb-3" />
                    <span className="block font-bold text-[#0F172A] text-sm">Zéro Maintenance</span>
                    <span className="text-xs text-[#64748B]">Géré par experts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi opter pour l'IP ? */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
              Pourquoi opter pour une solution de téléphonie Tout IP ?
            </h2>
            <p className="text-[#64748B] text-lg leading-relaxed">
              Découvrez les avantages d'une infrastructure moderne, flexible et économique pour votre entreprise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card 
              icon={<Zap className="h-7 w-7 text-[#2563EB]" />}
              title="Installation Rapide"
              description="Vos postes n'ont qu'à être branchés (Plug & Play) pour fonctionner immédiatement."
              color="#2563EB"
            />
            <Card 
              icon={<Users className="h-7 w-7 text-[#2DD4BF]" />}
              title="Autonomie"
              description="Chaque utilisateur contrôle sa téléphonie, au bureau comme en déplacement."
              color="#2DD4BF"
            />
            <Card 
              icon={<Cloud className="h-7 w-7 text-[#2563EB]" />}
              title="Flexibilité du Cloud"
              description="Déplacez vos téléphones où vous le souhaitez, votre configuration vous suit partout."
              color="#2563EB"
            />
            <Card 
              icon={<Smartphone className="h-7 w-7 text-[#2DD4BF]" />}
              title="Large Gamme"
              description="Un vaste choix de modèles de téléphones disponibles pour s'adapter à chaque usage."
              color="#2DD4BF"
            />
            <Card 
              icon={<Settings className="h-7 w-7 text-[#2563EB]" />}
              title="Administration Simple"
              description="Gérez vos lignes, vos redirections et vos services via une interface intuitive."
              color="#2563EB"
            />
            <Card 
              icon={<TrendingDown className="h-7 w-7 text-[#2DD4BF]" />}
              title="Coûts Réduits"
              description="Réduction drastique des frais d'installation et de maintenance informatique."
              color="#2DD4BF"
            />
          </div>
        </div>
      </section>

      {/* Optimisation et Mutualisation */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-[#0F172A] rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <Network className="w-full h-full text-white" />
            </div>
            
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                Optimisez vos coûts et vos <span className="text-[#2DD4BF]">infrastructures</span>
              </h2>
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6 text-white/80 text-lg leading-relaxed">
                  <p>
                    La solution Centrex ne nécessite aucun PaBX à acquérir ni à maintenir. T-LINK vous fournit une solution complète incluant les services, les terminaisons d'appels et la connexion Internet.
                  </p>
                </div>
                <div className="space-y-6 text-white/80 text-lg leading-relaxed">
                  <p>
                    Vous mutualisez votre réseau informatique pour votre téléphonie et Internet sur l'ensemble de vos sites. La solution permet d'intégrer de nouveaux collaborateurs simplement.
                  </p>
                </div>
              </div>
              
              <div className="mt-16 flex flex-wrap gap-12 border-t border-white/10 pt-10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <ShieldCheck className="h-7 w-7 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <span className="block font-bold text-white text-2xl tracking-tight">100% SÉCURISÉ</span>
                    <span className="text-sm text-white/50 uppercase tracking-widest">Plateforme robuste</span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <MousePointer2 className="h-7 w-7 text-[#2563EB]" />
                  </div>
                  <div>
                    <span className="block font-bold text-white text-2xl tracking-tight">AUTONOMIE</span>
                    <span className="text-sm text-white/50 uppercase tracking-widest">Contrôle total</span>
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

function Card({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
      <div className="w-16 h-16 bg-[#F8FAFC] rounded-2xl shadow-sm flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500" style={{ color }}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#0F172A] mb-4">{title}</h3>
      <p className="text-[#64748B] leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}

export default TelephonieHebergee;
