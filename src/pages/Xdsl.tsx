import React from "react";
import { Layout } from "@/components/layout/Layout";
import heroImg from "../assets/pages/xdsl/hero.jpg";
import infraImg from "../assets/pages/xdsl/detail.jpg";
import { 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  Settings, 
  Activity, 
  BarChart3,
  ShieldCheck
} from "lucide-react";

export function Xdsl() {
  const xdslServices = [
    {
      title: "ADSL",
      description: "Accès Internet haut débit jusqu'à 20 Mb/s sur une simple ligne analogique. Solution fiable et économique.",
      icon: <Activity className="h-8 w-8 text-[#2563EB]" />,
      features: [
        "Jusqu'à 20 Mb/s",
        "Ligne analogique simple",
        "Administration en temps réel",
        "Faible coût",
        "Déploiement rapide",
        "Couverture nationale"
      ]
    },
    {
      title: "VDSL",
      description: "Accès Internet ultra-haut débit jusqu'à 100 Mb/s pour les entreprises situées à proximité du central.",
      icon: <Zap className="h-8 w-8 text-[#2DD4BF]" />,
      features: [
        "Jusqu'à 100 Mb/s",
        "Performance boostée",
        "Pilotez vos liaisons",
        "Déploiement immédiat",
        "Économique",
        "Couverture optimisée"
      ]
    },
    {
      title: "SDSL",
      description: "Débits symétriques garantis avec une GTR de 4h pour vos applications critiques et le SaaS.",
      icon: <BarChart3 className="h-8 w-8 text-[#2563EB]" />,
      features: [
        "Jusqu'à 20 Mb/s symétriques",
        "GTR 4H garantie",
        "Débits 100% garantis",
        "Idéal SaaS & Visio",
        "Interconnexion de sites",
        "Stabilité maximale"
      ]
    }
  ];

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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Infrastructure Cuivre Pro</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">XDSL</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Une gamme de solutions ajustées selon l’activité de votre entreprise, votre budget et votre niveau d’usage. Opérateur de proximité.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Vérifier mon éligibilité
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
              Nos Accès Internet Cuivre
            </h2>
            <p className="text-[#64748B] text-lg">
              De l'ADSL économique au SDSL professionnel avec débit garanti, choisissez la technologie qui correspond à vos besoins réels.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {xdslServices.map((service, idx) => (
              <div key={idx} className="group p-10 rounded-[3rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">{service.title}</h3>
                <p className="text-[#64748B] mb-8 leading-relaxed text-sm">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-[#0F172A] font-medium">
                      <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-2 font-bold text-[#2563EB] group-hover:gap-3 transition-all cursor-default">
                  Inclus dans l'offre core
                  <Settings className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4" />
                Services Professionnels
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Plus qu'une simple connexion internet
              </h2>
              <div className="space-y-10">
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">01</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">Pilotage en temps réel</h4>
                    <p className="text-[#64748B]">Depuis votre interface dédiée, vous pouvez administrer vos routeurs et piloter vos liaisons en temps réel pour une maîtrise totale.</p>
                  </div>
                </div>
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">02</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">GTR 4H Garantie</h4>
                    <p className="text-[#64748B]">Sur nos liens SDSL, nous nous engageons sur une Garantie de Temps de Rétablissement de 4 heures pour assurer votre continuité d'activité.</p>
                  </div>
                </div>
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">03</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">Déploiement Agile</h4>
                    <p className="text-[#64748B]">Profitez de la meilleure couverture géographique en France avec une mise en service rapide et un accompagnement de proximité.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2563EB]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white">
                <img 
                  src={infraImg} 
                  alt="Infrastructure Réseau Professionnelle"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 bg-[#2DD4BF]/10 rounded-xl flex items-center justify-center">
                      <Globe className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <span className="text-2xl font-bold text-[#0F172A]">100%</span>
                  </div>
                  <p className="text-sm font-medium text-[#64748B]">Couverture France</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Xdsl;
