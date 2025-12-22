import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  Network, 
  Globe, 
  Monitor, 
  CheckCircle2,
  Zap,
  ShieldCheck,
  Lock,
  Activity,
  Cpu,
  Smartphone,
  ArrowRight
} from "lucide-react";

export function Vpn() {
  const vpnFeatures = [
    {
      title: "Interconnexion MPLS",
      description: "Basée sur un cœur de réseau MPLS (Multi Protocol Label Switching), notre solution VPN IP est le socle de vos solutions digitales multi-sites.",
      icon: <Network className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Architecture Any-to-Any",
      description: "Votre propre réseau IP MPLS privé et étanche, indépendant des opérateurs traditionnels, sans passer par un site central.",
      icon: <Globe className="h-6 w-6 text-[#2DD4BF]" />
    },
    {
      title: "Accès Nomades",
      description: "Permettez à vos utilisateurs nomades d'accéder aux ressources de l'entreprise en toute confidentialité selon vos règles.",
      icon: <Smartphone className="h-6 w-6 text-[#2563EB]" />
    }
  ];

  const supplementaryServices = [
    "Firewall en cœur de réseau",
    "Redondance multi-technologies",
    "Accès distant sécurisé",
    "Téléphonie IP intégrée",
    "Supervision complète 24/7",
    "Hébergement d'applications"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden -mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1766163722058.png?width=8000&height=8000&resize=contain)`,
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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Réseau Privé Managé</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              VPN <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">IP MPLS</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Raccordez vos différents sites en toute simplicité. Augmentez la capacité et la rapidité d'échange de données au-delà de toute limite géographique.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Étude multi-sites
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4" />
                Réseau Privé & Sécurisé
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                L'interconnexion de sites sans contraintes
              </h2>
              <p className="text-[#64748B] text-lg mb-8 leading-relaxed">
                T-LINK vous apporte son savoir-faire pour vous fournir une solution managée, flexible, performante et évolutive capable d'accompagner la croissance de votre business. Libérez-vous des contraintes liées à la distance.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-100 shadow-sm transition-all hover:shadow-md">
                  <h3 className="font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#2DD4BF]" /> MPLS Natif
                  </h3>
                  <p className="text-sm text-[#64748B]">Performance et priorité des flux applicatifs garanties sur tout votre réseau.</p>
                </div>
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-100 shadow-sm transition-all hover:shadow-md">
                  <h3 className="font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#2DD4BF]" /> Sécurité Totale
                  </h3>
                  <p className="text-sm text-[#64748B]">Réseau privé étanche, indépendant d'Internet pour une protection maximale.</p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2563EB]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative bg-[#0F172A] p-10 rounded-[3rem] shadow-2xl border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-8">Services Complémentaires</h3>
                <ul className="space-y-4">
                  {supplementaryServices.map((service, i) => (
                    <li key={i} className="flex items-center gap-4 text-white/80">
                      <CheckCircle2 className="h-5 w-5 text-[#2DD4BF]" />
                      <span className="font-medium">{service}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-lg text-white/60 italic leading-relaxed">
                    "Une architecture « Any to Any », sans passer par un site central, pour une fluidité d'échange optimale."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {vpnFeatures.map((feature, i) => (
              <div key={i} className="group p-10 rounded-[2.5rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">{feature.title}</h3>
                <p className="text-[#64748B] leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Supervision Section */}
          <div className="bg-[#0F172A] rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <Activity className="w-full h-full text-white" />
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                  Pilotez votre réseau de manière <span className="text-[#2DD4BF]">autonome</span>
                </h2>
                <p className="text-white/70 text-lg mb-8 leading-relaxed">
                  Avec notre solution de supervision, vous maîtrisez totalement et en temps réel tout ce qu'il se passe sur votre réseau depuis votre interface dédiée.
                </p>
                <div className="space-y-8 mt-10">
                  <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                    <div className="mt-1 p-2 bg-[#2DD4BF]/20 rounded-lg">
                      <Monitor className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-1">Visualisation Temps Réel</h4>
                      <p className="text-white/50 text-sm">Consommation de bande passante et état de connexion de tous vos sites critiques.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                    <div className="mt-1 p-2 bg-[#2563EB]/20 rounded-lg">
                      <Activity className="h-6 w-6 text-[#2563EB]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-1">Indicateurs de Qualité (QoS)</h4>
                      <p className="text-white/50 text-sm">Surveillez la latence, la gigue et la perte de paquets en continu 24/7/365.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 shadow-3xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="text-white font-bold tracking-widest uppercase text-xs">Security Operations Center</div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                </div>
                <div className="space-y-8">
                  {[
                    { label: "Site Paris - Siège", value: 85, color: "bg-[#2563EB]" },
                    { label: "Site Lyon - Agence", value: 42, color: "bg-[#2DD4BF]" },
                    { label: "Site Bordeaux - Logistique", value: 67, color: "bg-[#2563EB]" }
                  ].map((site, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between text-xs text-white/60 font-medium uppercase tracking-wider">
                        <span>{site.label}</span>
                        <span>{site.value}% BP</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${site.color} rounded-full transition-all duration-1000`} style={{ width: `${site.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 pt-10 border-t border-white/10 flex justify-around">
                  <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-1">Latence</div>
                    <div className="text-white font-bold text-xl">12ms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-1">Gigue</div>
                    <div className="text-white font-bold text-xl">2ms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-1">Uptime</div>
                    <div className="text-white font-bold text-xl">99.9%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-[#2563EB] rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl relative z-10 text-white">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                Prêt à connecter vos <span className="text-[#2DD4BF]">Business Units</span> ?
              </h2>
              <p className="text-white/80 text-xl mb-12 leading-relaxed">
                Libérez-vous des contraintes géographiques. Nos experts conçoivent pour vous le réseau privé dont votre organisation a besoin pour croître sereinement.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/contact" className="bg-[#0F172A] text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl">
                  Demander une étude VPN
                </Link>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl border border-white/20 flex items-center justify-center bg-white/5">
                    <Network className="h-6 w-6 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 font-bold uppercase tracking-widest">Multi-sites</div>
                    <div className="font-bold text-lg">Architecture sur mesure</div>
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

export default Vpn;
