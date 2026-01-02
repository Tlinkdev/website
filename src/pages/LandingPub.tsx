import React from "react";
import { Link } from "react-router-dom";
import { 
  Phone, 
  Wifi, 
  Globe, 
  Shield, 
  Server, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Headphones,
  Building2,
  Clock,
  Users
} from "lucide-react";

const LOGO_URL = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=400&height=400&resize=contain";

export function LandingPub() {
  const services = [
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Téléphonie VoIP",
      description: "Standard hébergé, Trunk SIP et communications unifiées"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Fibre Optique",
      description: "Fibre mutualisée FTTH et dédiée FTTO jusqu'à 10 Gb/s"
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "Solutions WiFi",
      description: "Couverture sans fil professionnelle et sécurisée"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Sécurité Réseau",
      description: "Firewall, VPN et protection de vos infrastructures"
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "Équipements Pro",
      description: "PBX, centres d'appel et matériel téléphonique"
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Support Dédié",
      description: "Assistance technique 5j/7 et supervision 24/7"
    }
  ];

  const stats = [
    { value: "15+", label: "Années d'expertise" },
    { value: "500+", label: "Entreprises connectées" },
    { value: "99.9%", label: "Disponibilité réseau" },
    { value: "24/7", label: "Supervision" }
  ];

  const benefits = [
    "Opérateur télécom agréé ARCEP",
    "Interlocuteur unique pour tous vos besoins",
    "Solutions sur mesure et évolutives",
    "Tarifs compétitifs et transparents",
    "Support technique réactif",
    "Accompagnement personnalisé"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#2563EB]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <img 
              src={LOGO_URL} 
              alt="T-Link Network Operateur" 
              className="h-20 md:h-24 mx-auto mb-8 drop-shadow-2xl"
            />
            
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse"></span>
              <span className="text-white/90 text-sm font-semibold">Opérateur Télécom B2B</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              VoIP, Fibre & Cloud
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#60A5FA]">
                pour les Entreprises
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Votre partenaire télécom expert pour une infrastructure réseau performante, sécurisée et évolutive.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link 
                to="/contact?subject=Demande%20de%20devis"
                className="inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1D4ED8] transition-all shadow-2xl shadow-blue-500/30 hover:scale-105"
              >
                Demander un Devis Gratuit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="tel:0426787535"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
              >
                <Phone className="h-5 w-5" />
                04 26 78 75 35
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/60 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
              Nos Solutions <span className="text-[#2563EB]">Télécom</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Une gamme complète de services pour répondre à tous vos besoins de connectivité et de communication.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group p-8 bg-slate-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#2563EB] hover:to-[#1D4ED8] transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-[#2563EB]/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center text-[#2563EB] group-hover:text-white mb-6 transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-white mb-3 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Pourquoi Choisir <span className="text-[#2DD4BF]">T-Link ?</span>
              </h2>
              <p className="text-lg text-white/70 mb-10">
                Un guichet unique pour tous vos besoins télécoms. T-Link prend tout en charge, vous vous concentrez sur votre métier.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#2DD4BF] flex-shrink-0" />
                    <span className="text-white/90">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-white/5 rounded-2xl">
                  <Building2 className="h-10 w-10 text-[#2DD4BF] mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-1">TPE/PME</div>
                  <div className="text-white/60 text-sm">à Grands Comptes</div>
                </div>
                <div className="text-center p-6 bg-white/5 rounded-2xl">
                  <Users className="h-10 w-10 text-[#2DD4BF] mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-1">Multi-sites</div>
                  <div className="text-white/60 text-sm">Connectivité nationale</div>
                </div>
                <div className="text-center p-6 bg-white/5 rounded-2xl">
                  <Clock className="h-10 w-10 text-[#2DD4BF] mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-1">GTR 4h</div>
                  <div className="text-white/60 text-sm">Intervention rapide</div>
                </div>
                <div className="text-center p-6 bg-white/5 rounded-2xl">
                  <Zap className="h-10 w-10 text-[#2DD4BF] mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-1">100%</div>
                  <div className="text-white/60 text-sm">Français</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-3xl p-12 md:p-16 shadow-2xl shadow-blue-500/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à transformer vos télécoms ?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Contactez-nous pour un audit gratuit de votre infrastructure et découvrez comment optimiser vos coûts télécoms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact?subject=Audit%20gratuit"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2563EB] px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all hover:scale-105"
              >
                Audit Gratuit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="tel:0426787535"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
              >
                <Phone className="h-5 w-5" />
                Appelez-nous
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#0F172A]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <img src={LOGO_URL} alt="T-Link" className="h-10" />
            <div className="text-white/60 text-sm text-center md:text-left">
              T-Link Network Operateur • 6 Bd des Monts d'Or, 69580 Sathonay-Camp
            </div>
            <div className="flex items-center gap-4 text-white/80">
              <a href="tel:0426787535" className="hover:text-white transition-colors">04 26 78 75 35</a>
              <span className="text-white/30">|</span>
              <Link to="/" className="hover:text-white transition-colors">tlinkoperateur.com</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPub;
