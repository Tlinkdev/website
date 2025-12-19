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
  Globe,
  Monitor,
  Mic2,
  Lock,
  MessageSquare
} from "lucide-react";

export function PbxStandard() {
  const mainBenefits = [
    {
      title: "Architecture IP Native",
      description: "Une infrastructure moderne prête pour le futur, simplifiant la maintenance et réduisant les coûts.",
      icon: <Server className="h-6 w-6 text-primary" />
    },
    {
      title: "Collaboration Unifiée",
      description: "Intégrez voix, vidéo et messagerie dans une interface unique pour vos collaborateurs.",
      icon: <Video className="h-6 w-6 text-accent" />
    },
    {
      title: "Mobilité Totale",
      description: "Vos collaborateurs restent joignables partout, sur n'importe quel terminal (PC, Smartphone, Tablette).",
      icon: <Smartphone className="h-6 w-6 text-primary" />
    }
  ];

  const advancedFeatures = [
    {
      title: "Accueil Professionnel",
      description: "SVI multi-niveaux, files d'attente intelligentes et musiques d'attente personnalisables.",
      icon: <Users className="h-6 w-6 text-accent" />
    },
    {
      title: "Gestion Simplifiée",
      description: "Interface d'administration intuitive pour gérer vos extensions et vos règles de routage en temps réel.",
      icon: <Settings className="h-6 w-6 text-primary" />
    },
    {
      title: "Sécurité Maximale",
      description: "Chiffrement des communications et protection contre les tentatives d'intrusion et de fraude.",
      icon: <Lock className="h-6 w-6 text-accent" />
    },
    {
      title: "Analytique Avancée",
      description: "Statistiques détaillées sur vos flux d'appels pour optimiser votre qualité de service.",
      icon: <Activity className="h-6 w-6 text-primary" />
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-900 overflow-hidden min-h-[80vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="PBX System Background" 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <nav className="flex mb-8 text-xs text-white/60">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <span className="mx-2">/</span>
            <Link to="/offres/equipements" className="hover:text-white transition-colors">Équipements</Link>
            <span className="mx-2">/</span>
            <span className="text-accent font-medium uppercase tracking-wider">PBX Standard</span>
          </nav>
          
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/20 text-accent text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <Zap className="h-3 w-3" /> Technologie de pointe
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-display font-bold text-white mb-8 leading-[1.1]">
              Standard <span className="text-white/40">PBX</span> <br />
              <span className="text-accent underline decoration-primary decoration-4 underline-offset-8">Studio Professionnel</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
              Le centre névralgique de votre communication. Une solution robuste, flexible et intuitive conçue pour propulser votre accueil client vers de nouveaux sommets.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-primary text-slate-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20">
                Configurer ma solution
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all">
                Voir la démo
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
      </section>

      {/* Intro Stats Section */}
      <section className="py-24 bg-white -mt-10 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {mainBenefits.map((benefit, idx) => (
              <div key={idx} className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 group-hover:bg-primary transition-all">
                  <div className="group-hover:text-white transition-colors">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Breakdown Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-dark" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-dark)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Une puissance de traitement <span className="text-primary">exceptionnelle</span>
            </h2>
            <p className="text-white/60 text-lg">
              Notre PBX Standard intègre les dernières innovations en matière de télécommunications pour garantir une fluidité totale, même en pic d'activité.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/20">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-white">Installation Instantanée</h4>
                  <p className="text-white/50">Déploiement rapide grâce à notre architecture pré-configurée et auto-adaptative.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center border border-accent/20">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-white">Multi-site Transparent</h4>
                  <p className="text-white/50">Gérez plusieurs bureaux physiques comme un seul réseau local unifié.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/20">
                  <Mic2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-white">Qualité Audio HD</h4>
                  <p className="text-white/50">Support complet des codecs large bande pour une clarté de voix inégalée.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-10 bg-primary/20 rounded-full blur-[100px] opacity-20 animate-pulse" />
              <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl bg-slate-800 p-2">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
                  alt="Tech infrastructure" 
                  className="w-full h-full object-cover rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-10 left-10 right-10 bg-slate-900/90 backdrop-blur-xl p-8 rounded-3xl border border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/20 rounded-xl">
                      <ShieldCheck className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-lg">Fiabilité 99.99%</div>
                      <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Uptime garanti</div>
                    </div>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[99.99%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features Grid */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Fonctionnalités Expertes</div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 leading-tight">
                Tout ce dont votre équipe a <br />
                besoin pour <span className="text-accent italic underline decoration-accent/20 decoration-8 underline-offset-4">exceller</span>
              </h2>
            </div>
            <Link to="/contact" className="group flex items-center gap-2 text-slate-900 font-bold hover:text-primary transition-colors">
              Explorer toutes les options
              <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advancedFeatures.map((feature, idx) => (
              <div key={idx} className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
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

      {/* Hardware Spotlight */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[4rem] p-8 md:p-16 border border-slate-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -ml-32 -mb-32" />
            
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
                  <Monitor className="h-3 w-3" /> Matériel Haute Performance
                </div>
                <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                  Des terminaux élégants et ergonomiques
                </h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                  L'expérience PBX passe aussi par le hardware. Nous sélectionnons les meilleurs postes IP du marché pour offrir un confort d'utilisation exceptionnel à vos collaborateurs.
                </p>
                
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-accent/30 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <Activity className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-800">Écrans LCD haute résolution & tactiles</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Headset className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-800">Qualité sonore HD large bande</span>
                  </div>
                </div>

                <Link to="/offres/equipements" className="inline-flex items-center gap-2 text-primary font-bold group">
                  Découvrir toute la gamme matériel
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-accent rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition-all duration-500" />
                  <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white p-2 bg-slate-50">
                    <img 
                      src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop" 
                      alt="PBX Hardware" 
                      className="w-full aspect-[4/3] object-cover rounded-[2.5rem]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-slate-900 rounded-[3.5rem] p-12 md:p-24 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
            
            <div className="max-w-4xl relative z-10 text-center mx-auto">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
                Prêt à <span className="text-primary underline decoration-primary/30 decoration-8 underline-offset-8">transformer</span> votre téléphonie ?
              </h2>
              <p className="text-white/60 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
                Nos conseillers experts sont à votre disposition pour réaliser une étude gratuite de vos besoins et vous proposer la solution PBX la plus adaptée.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link to="/contact" className="w-full sm:w-auto bg-accent text-slate-900 px-12 py-6 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-2xl shadow-accent/20">
                  Obtenir un devis personnalisé
                </Link>
                <div className="flex items-center gap-4 text-white p-2">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/10 group-hover:bg-primary/20 transition-all">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-white/40">Besoin d'aide ?</div>
                    <div className="font-bold">Chattez avec un expert</div>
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
