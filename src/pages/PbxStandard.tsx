import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import heroImg from "../assets/pages/telephonie-overview/hero.jpg";
import { 
  Server, 
  Settings, 
  Headset, 
  Smartphone, 
  ShieldCheck,
  Zap,
  Globe,
  Monitor,
  CheckCircle2,
  ArrowUpRight,
  Activity,
  Users,
  MessageSquare,
  ArrowRight
} from "lucide-react";

export function PbxStandard() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden -mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroImg})`,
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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Maîtrise Infrastructureale</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              Standard Téléphonique <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">PBX</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Le centre névralgique de votre communication. Une solution robuste, flexible et intuitive conçue pour propulser votre accueil client vers de nouveaux sommets.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Étudier mon projet
                  <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Intro Section - Two Column Pattern */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <Server className="h-4 w-4" />
                Infrastructure Dédiée
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                La puissance d'un standard physique de nouvelle génération
              </h2>
              <p className="text-[#64748B] text-lg mb-8 leading-relaxed">
                Notre solution PBX (Private Branch Exchange) offre une maîtrise totale de votre infrastructure de communication. Idéal pour les entreprises souhaitant conserver leurs équipements sur site tout en profitant des avantages du Tout IP.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-100 transition-all hover:bg-white hover:shadow-lg">
                  <h3 className="font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-[#2DD4BF]" /> IP Native
                  </h3>
                  <p className="text-sm text-[#64748B]">Prêt pour le futur, simplifiant la maintenance et réduisant les coûts.</p>
                </div>
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-100 transition-all hover:bg-white hover:shadow-lg">
                  <h3 className="font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#2563EB]" /> Sécurité
                  </h3>
                  <p className="text-sm text-[#64748B]">Communications chiffrées et protection contre les tentatives d'intrusion.</p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2563EB]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-64 rounded-3xl overflow-hidden shadow-xl border border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
                      alt="Tech Infrastructure" 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                  <div className="bg-[#2563EB] p-8 rounded-3xl text-white shadow-xl">
                    <Globe className="h-8 w-8 mb-4 opacity-50" />
                    <div className="text-3xl font-bold">99.9%</div>
                    <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Disponibilité</div>
                  </div>
                </div>
                <div className="pt-8 space-y-4">
                  <div className="bg-[#2DD4BF] p-8 rounded-3xl text-[#0F172A] shadow-xl">
                    <Activity className="h-8 w-8 mb-4 opacity-50" />
                    <div className="text-3xl font-bold">HD</div>
                    <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Qualité Audio</div>
                  </div>
                  <div className="h-64 rounded-3xl overflow-hidden shadow-xl border border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop" 
                      alt="PBX Hardware" 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
              Une solution complète pour vos besoins métiers
            </h2>
            <p className="text-[#64748B] text-lg leading-relaxed">
              Découvrez les fonctionnalités avancées intégrées à notre standard pour optimiser votre productivité au quotidien.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="h-7 w-7 text-[#2563EB]" />}
              title="Accueil Professionnel"
              description="SVI multi-niveaux, files d'attente intelligentes et musiques d'attente personnalisables."
              color="#2563EB"
            />
            <FeatureCard 
              icon={<Smartphone className="h-7 w-7 text-[#2DD4BF]" />}
              title="Mobilité Totale"
              description="Vos collaborateurs restent joignables partout, sur n'importe quel terminal (PC, Smartphone)."
              color="#2DD4BF"
            />
            <FeatureCard 
              icon={<Settings className="h-7 w-7 text-[#2563EB]" />}
              title="Gestion Simplifiée"
              description="Interface d'administration intuitive pour gérer vos extensions et vos règles de routage."
              color="#2563EB"
            />
            <FeatureCard 
              icon={<Activity className="h-7 w-7 text-[#2DD4BF]" />}
              title="Analytique Avancée"
              description="Statistiques détaillées sur vos flux d'appels pour optimiser votre qualité de service."
              color="#2DD4BF"
            />
            <FeatureCard 
              icon={<Headset className="h-7 w-7 text-[#2563EB]" />}
              title="Collaboration Unifiée"
              description="Intégrez voix, vidéo et messagerie dans une interface unique pour vos collaborateurs."
              color="#2563EB"
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-7 w-7 text-[#2DD4BF]" />}
              title="Fiabilité Garantie"
              description="Une infrastructure robuste conçue pour fonctionner 24/7 sans interruption technique."
              color="#2DD4BF"
            />
          </div>
        </div>
      </section>

      {/* Hardware Spotlight Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-[#0F172A] rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <Monitor className="w-full h-full text-white" />
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[#2DD4BF] text-sm font-bold mb-4 uppercase tracking-wider">
                  <Headset className="h-4 w-4" />
                  Terminaux IP
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                  Des équipements élégants et ergonomiques
                </h2>
                <div className="space-y-6 text-white/80 text-lg leading-relaxed mb-10">
                  <p>
                    L'expérience PBX passe aussi par le hardware. Nous sélectionnons les meilleurs postes IP du marché pour offrir un confort d'utilisation exceptionnel.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Écrans LCD tactiles",
                      "Qualité sonore HD",
                      "Touches programmables",
                      "Bluetooth & Wi-Fi intégré"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#2DD4BF] flex-shrink-0" />
                        <span className="text-white/90 text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-[#2DD4BF] text-[#0F172A] px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all">
                  Découvrir la gamme
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative group">
                <div className="absolute -inset-10 bg-[#2DD4BF]/20 rounded-full blur-[100px] opacity-20 transition-opacity group-hover:opacity-30" />
                <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop" 
                    alt="PBX Postes" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-white rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl border border-slate-100 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Prêt à <span className="text-[#2563EB]">transformer</span> votre téléphonie ?
              </h2>
              <p className="text-[#64748B] text-lg mb-12 leading-relaxed">
                Nos conseillers experts sont à votre disposition pour réaliser une étude gratuite de vos besoins et vous proposer la solution PBX la plus adaptée.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/contact" className="bg-[#2563EB] text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-[#2563EB]/20">
                  Demander un devis personnalisé
                </Link>
                <div className="flex items-center gap-4 text-[#0F172A]">
                  <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-[#2DD4BF]" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-[#64748B]">Une question ?</div>
                    <div className="font-bold text-[#2563EB]">Chattez avec un expert</div>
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

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="p-10 rounded-[3rem] bg-white border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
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

export default PbxStandard;
