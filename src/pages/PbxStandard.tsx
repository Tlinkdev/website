import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import heroImg from "../assets/pages/telephonie-overview/hero.jpg";
import { 
  Phone, 
  Server, 
  Settings, 
  Headset, 
  Video, 
  Users, 
  Smartphone, 
  Activity, 
  CheckCircle2, 
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Globe
} from "lucide-react";

export function PbxStandard() {
  const features = [
    {
      title: "Téléphonie Interne",
      description: "Communications gratuites et illimitées entre tous vos collaborateurs, quel que soit leur site.",
      icon: <Phone className="h-6 w-6 text-primary" />
    },
    {
      title: "Serveur Vocal Interactif",
      description: "Un accueil personnalisé et automatisé pour orienter efficacement vos correspondants.",
      icon: <Users className="h-6 w-6 text-accent" />
    },
    {
      title: "Routage Intelligent",
      description: "Distribution automatique des appels selon la disponibilité et les compétences de vos équipes.",
      icon: <Activity className="h-6 w-6 text-primary" />
    },
    {
      title: "Convergence Mobile",
      description: "Retrouvez toutes les fonctionnalités de votre poste fixe sur votre smartphone.",
      icon: <Smartphone className="h-6 w-6 text-accent" />
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
          <section className="relative pt-32 pb-20 bg-slate-900 overflow-hidden min-h-[70vh] flex items-center -mt-20">
              <div className="absolute inset-0 z-0">
                <img 
                  src={heroImg} 
                  alt="PBX System Background" 
                  className="w-full h-full object-cover opacity-50"
                />
              </div>

        <div className="absolute inset-0 bg-slate-900/60 z-[1]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
        
          <div className="container mx-auto px-4 relative z-10">
            <nav className="flex mb-8 text-xs text-white/60">
              <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
              <span className="mx-2">/</span>
              <Link to="/offres/equipements" className="hover:text-white transition-colors">Équipements</Link>
              <span className="mx-2">/</span>
              <span className="text-white font-medium uppercase tracking-wider">PBX Standard</span>
            </nav>
            
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
                Standard <span className="text-white">PBX</span> Studio
              </h1>
              <p className="text-xl text-white/80 leading-relaxed max-w-2xl">

              Le cœur de votre communication d'entreprise. Une solution puissante, évolutive et simplifiée pour une gestion optimale de vos flux.
            </p>
          </div>
        </div>
      </section>

      {/* Why PBX Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-bold mb-4 uppercase tracking-wider">
                <Server className="h-4 w-4" />
                Performance & Disponibilité
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                Pourquoi choisir notre serveur de communication PBX ?
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                L'offre de téléphonie d'entreprise T-LINK couvre tous les aspects de la communication vocale et visuelle moderne. Notre solution clé en main vous permet de bénéficier d'une haute disponibilité et d'une gestion optimisée de vos flux de communications.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Standard téléphonique IP ou sur PC",
                  "Salle de visioconférence intégrée",
                  "Convergence téléphonie fixe-mobile",
                  "Accueil interactif automatisé (SVI)"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl opacity-50" />
              <div className="relative bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-800">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Solution Tout-en-Un</h3>
                </div>
                <p className="text-slate-400 mb-8">
                  Un système préconfiguré, à la fois simple et puissant, conçu spécifiquement pour offrir aux TPE et PME un service de téléphonie évolué et professionnel.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                    <div className="text-2xl font-bold text-white mb-1">Simple</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Installation</div>
                  </div>
                    <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                      <div className="text-2xl font-bold text-white mb-1">Puissant</div>
                      <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Fonctionnalités</div>
                    </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-accent/20 transition-colors group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-[3rem] blur-3xl opacity-50" />
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop" 
                    alt="Standard téléphonique matériel" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="inline-flex items-center gap-2 bg-accent text-slate-900 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                      <Zap className="h-3 w-3" /> Dernière Génération
                    </div>
                    <p className="text-white font-medium">Postes IP hautes performances avec écrans HD et touches programmables.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-accent text-sm font-bold mb-4 uppercase tracking-wider">
                <Headset className="h-4 w-4" />
                Équipement Matériel
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                Un équipement à la hauteur de vos ambitions
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Le standard téléphonique est le point névralgique d'une organisation. Son efficacité passe par des outils intuitifs générant du confort pour vos collaborateurs avec l'affichage de la disponibilité en temps réel.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Transferts Simplifiés</h4>
                    <p className="text-sm text-slate-600">Une simple touche pour transférer vos appels en toute fluidité.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Gamme Complète</h4>
                    <p className="text-sm text-slate-600">Postes adaptés à tous les profils : accueil, VIP, nomades.</p>
                  </div>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-primary transition-all group shadow-lg">
                Découvrir la gamme
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <pattern id="grid-pbx" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid-pbx)" />
              </svg>
            </div>
            <div className="max-w-3xl relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
                Optimisez votre <span className="text-accent">accueil téléphonique</span> dès aujourd'hui
              </h2>
              <p className="text-white/70 text-lg mb-12 leading-relaxed">
                Rendez votre entreprise plus efficace et plus productive avec un standard PBX de dernière génération. Nos experts vous accompagnent pour une installation sur mesure.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/contact" className="bg-accent text-slate-900 px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl">
                  Demander un devis gratuit
                </Link>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50">Disponibilité immédiate</div>
                    <div className="font-bold">Contactez nos experts</div>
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

export default PbxStandard;
