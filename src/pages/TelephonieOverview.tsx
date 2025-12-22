import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  Cloud, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Network, 
  Smartphone, 
  ShieldCheck
} from "lucide-react";
import heroImg from "../assets/pages/telephonie-overview/hero.jpg";
import mainImg from "../assets/services/connectivity.jpg";

export function TelephonieOverview() {
  const services = [
    {
      title: "Fixe VoIP / SIP",
      description: "Optimisez vos communications avec le Trunk SIP et préparez la fin du réseau cuivre.",
      icon: <Network className="h-8 w-8 text-[#2563EB]" />,
      href: "/offres/telephonie/voip-sip",
      features: ["Trunk SIP", "Économies immédiates", "Qualité HD", "Migration cuivre"]
    },
    {
      title: "Téléphonie Hébergée",
      description: "Un standard téléphonique 100% cloud, flexible et sans investissement matériel.",
      icon: <Cloud className="h-8 w-8 text-[#2DD4BF]" />,
      href: "/offres/telephonie/hebergee",
      features: ["Centrex IP", "Zéro maintenance", "Plug & Play", "Administration simple"]
    },
    {
      title: "Téléphonie Unifiée",
      description: "Regroupez tous vos outils : voix, vidéo, messagerie et collaboration mobile.",
      icon: <Smartphone className="h-8 w-8 text-[#2563EB]" />,
      href: "/offres/telephonie/unifiee",
      features: ["Convergence fixe-mobile", "Vidéoconférence", "Softphone", "Messagerie unique"]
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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Performance & Agilité</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              La Téléphonie <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">D'Entreprise</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Des solutions de communication agiles, performantes et économiques adaptées à toutes les tailles d'entreprises.
            </p>

             {/* CTA Button */}
             <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Parler à un expert
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Overview Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-6">
              Nos Solutions Télécoms
            </h2>
            <p className="text-[#64748B] text-lg">
              De la simple ligne VoIP à la convergence totale, T-LINK vous accompagne dans la modernisation de vos outils de communication.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group p-8 rounded-[2.5rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">{service.title}</h3>
                <p className="text-[#64748B] mb-8 leading-relaxed">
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
                <Link 
                  to={service.href}
                  className="inline-flex items-center gap-2 font-bold text-[#2563EB] group-hover:gap-3 transition-all"
                >
                  Découvrir l'offre
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why T-Link Section */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2563EB]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <img 
                src={mainImg} 
                alt="Expertise T-Link"
                className="relative rounded-[3rem] shadow-2xl border border-white"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-[#2DD4BF]/10 rounded-xl flex items-center justify-center">
                    <Zap className="h-6 w-6 text-[#2DD4BF]" />
                  </div>
                  <span className="text-2xl font-bold text-[#0F172A]">99.9%</span>
                </div>
                <p className="text-sm font-medium text-[#64748B]">Disponibilité garantie</p>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4" />
                Opérateur Engagé
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Pourquoi choisir T-LINK pour votre téléphonie ?
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">01</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">Opérateur Direct</h4>
                    <p className="text-[#64748B]">En tant qu'opérateur pure-player, nous maîtrisons l'intégralité de la chaîne technique pour vous garantir la meilleure qualité de service.</p>
                  </div>
                </div>
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">02</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">Support Local</h4>
                    <p className="text-[#64748B]">Fini les plateformes à l'étranger. Vous bénéficiez d'un accompagnement personnalisé par nos experts basés en France.</p>
                  </div>
                </div>
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 font-bold text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">03</div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] mb-2">Agilité Technologique</h4>
                    <p className="text-[#64748B]">Nous faisons évoluer nos solutions en permanence pour vous proposer les meilleurs outils de collaboration du marché.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-white border-t border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-display font-bold text-[#0F172A]">POLY</span>
            <span className="text-2xl font-display font-bold text-[#0F172A]">YEALINK</span>
            <span className="text-2xl font-display font-bold text-[#0F172A]">CISCO</span>
            <span className="text-2xl font-display font-bold text-[#0F172A]">3CX</span>
            <span className="text-2xl font-display font-bold text-[#0F172A]">ALCATEL</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default TelephonieOverview;
