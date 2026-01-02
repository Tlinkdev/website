import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  Phone, 
  CheckCircle2, 
  ArrowRight,
  Building2,
  Clock,
  Users,
  Cloud,
  Network,
  Globe,
  MessageSquare,
  Lock,
  Activity,
  Cpu,
  Star,
  Award,
  MapPin,
  Zap,
  Headphones,
  Wifi,
  Shield,
  Server,
  Mic2
} from "lucide-react";

const LOGO_URL_MOBILE = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=120&height=120&resize=contain&quality=70&format=webp";
const LOGO_URL_DESKTOP = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=200&height=200&resize=contain&quality=85&format=webp";

export function LandingPub() {
  const isMobile = useIsMobile();
  const LOGO_URL = isMobile ? LOGO_URL_MOBILE : LOGO_URL_DESKTOP;
  
  const stats = [
    { value: "15+", label: "Années d'expertise" },
    { value: "500+", label: "Entreprises connectées" },
    { value: "99.9%", label: "Disponibilité réseau" },
    { value: "24/7", label: "Supervision" }
  ];

  const fibreOffers = [
    {
      title: "Fibre Mutualisée FTTH",
      speed: "500 Mb/s",
      description: "Connectivité haut-débit économique pour PME",
      features: ["Réseau de collecte hybride", "Option bande passante voix garantie", "Installation simplifiée"],
      badge: "Économique"
    },
    {
      title: "Fibre Dédiée FTTO",
      speed: "Jusqu'à 10 Gb/s",
      description: "Très haut débit exclusif avec GTR 4h",
      features: ["Débits 100% garantis", "Haute disponibilité", "Supervision 24/7"],
      badge: "Premium"
    }
  ];

  const telephonieServices = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Trunk SIP / VoIP",
      description: "Connectez votre standard IP à notre réseau opérateur avec des tarifs ultra-compétitifs.",
      features: ["Compatibilité universelle", "Haute disponibilité", "Portabilité gratuite"]
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Standard Hébergé CentreX",
      description: "Un standard virtuel complet, flexible et évolutif sans investissement matériel.",
      features: ["Multi-sites", "Interface intuitive", "Zéro maintenance"]
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Communications Unifiées",
      description: "Convergence fixe-mobile, chat, visio et outils collaboratifs.",
      features: ["Softphone PC/Mac", "Application Mobile", "Présence temps réel"]
    }
  ];

  const otherSolutions = [
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "Solutions WiFi Pro",
      description: "Réseau sans fil stable, massif et sécurisé pour tous secteurs d'activité."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Sécurité Réseau",
      description: "Firewall, VPN et protection de vos infrastructures critiques."
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "Équipements Pro",
      description: "PBX, centres d'appel, matériel téléphonique YEALINK, POLY, CISCO."
    },
    {
      icon: <Mic2 className="h-8 w-8" />,
      title: "Studio Musical",
      description: "Messages d'accueil téléphoniques 100% personnalisés."
    }
  ];

  const benefits = [
    { icon: <Award className="h-5 w-5" />, text: "Opérateur télécom agréé ARCEP" },
    { icon: <Users className="h-5 w-5" />, text: "Interlocuteur unique pour tous vos besoins" },
    { icon: <Zap className="h-5 w-5" />, text: "Solutions sur mesure et évolutives" },
    { icon: <Star className="h-5 w-5" />, text: "Tarifs compétitifs et transparents" },
    { icon: <Headphones className="h-5 w-5" />, text: "Support technique réactif 5j/7" },
    { icon: <MapPin className="h-5 w-5" />, text: "Équipe 100% française basée à Lyon" }
  ];

  const partners = ["YEALINK", "POLY", "CISCO", "3CX", "ALCATEL"];

    return (
      <div className="min-h-screen bg-white">
        {/* Hero Section - Optimized for mobile */}
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#2563EB]">
          <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <img 
                  src={LOGO_URL} 
                  alt="T-Link Network Operateur" 
                  width="96"
                  height="96"
                  className="h-20 md:h-24 mx-auto mb-8"
                  loading="eager"
                  decoding="async"
                  style={{ minWidth: '80px', minHeight: '80px' }}
                />
            
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 bg-[#2DD4BF] rounded-full"></span>
                <span className="text-white/90 text-sm font-semibold">Opérateur Télécom agréé ARCEP</span>
              </div>

              <h1 className="text-3xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
                VoIP, Fibre & Cloud
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#60A5FA]">
                  pour les Entreprises
                </span>
              </h1>

              <p className="text-lg md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                Votre partenaire télécom expert pour une infrastructure réseau performante, sécurisée et évolutive.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16">
                <Link 
                  to="/contact?subject=Demande%20de%20devis"
                  className="inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1D4ED8] transition-colors"
                >
                  Demander un Devis Gratuit
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a 
                  href="tel:0426787535"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  04 26 78 75 35
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-8 md:pt-10 border-t border-white/10">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-white/60 text-xs md:text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-white to-transparent" />
        </section>

      {/* Fibre Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
              <Network className="h-4 w-4" />
              Connectivité Internet
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A] mb-4">
              Fibre Optique <span className="text-[#2563EB]">Professionnelle</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              L'épine dorsale de votre transformation digitale. Infrastructure robuste et évolutive.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {fibreOffers.map((offer, index) => (
              <div 
                key={index}
                className="relative p-6 md:p-8 bg-slate-50 rounded-2xl md:rounded-3xl border border-slate-100"
              >
                <div className="absolute top-4 md:top-6 right-4 md:right-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    index === 0 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {offer.badge}
                  </span>
                </div>
                
                <div className="w-12 md:w-14 h-12 md:h-14 bg-[#2563EB]/10 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                  {index === 0 ? <Activity className="h-6 md:h-7 w-6 md:w-7 text-[#2563EB]" /> : <Cpu className="h-6 md:h-7 w-6 md:w-7 text-[#2563EB]" />}
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-[#0F172A] mb-2">{offer.title}</h3>
                <div className="text-2xl md:text-3xl font-extrabold text-[#2563EB] mb-3">{offer.speed}</div>
                <p className="text-slate-600 mb-4 md:mb-6 text-sm md:text-base">{offer.description}</p>
                
                <ul className="space-y-2 md:space-y-3">
                  {offer.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 md:gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#2DD4BF] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Telephonie Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
              <Phone className="h-4 w-4" />
              Téléphonie d'Entreprise
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A] mb-4">
              Solutions <span className="text-[#2563EB]">VoIP & Cloud</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              De la simple ligne VoIP à la convergence totale, modernisez vos communications.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {telephonieServices.map((service, index) => (
              <div 
                key={index}
                className="p-6 md:p-8 bg-white rounded-xl md:rounded-2xl border border-slate-100"
              >
                <div className="w-12 md:w-14 h-12 md:h-14 bg-[#2563EB]/10 rounded-xl flex items-center justify-center text-[#2563EB] mb-4 md:mb-6">
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#0F172A] mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4 md:mb-6 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-[#2DD4BF] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Solutions */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A] mb-4">
              Et bien <span className="text-[#2563EB]">plus encore...</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {otherSolutions.map((solution, index) => (
              <div 
                key={index}
                className="p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-2xl"
              >
                <div className="w-10 md:w-12 h-10 md:h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center text-[#2563EB] mb-3 md:mb-4">
                  {solution.icon}
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#0F172A] mb-2">
                  {solution.title}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
                Pourquoi Choisir <span className="text-[#2DD4BF]">T-Link ?</span>
              </h2>
              <p className="text-base md:text-lg text-white/70 mb-8 md:mb-10">
                Un guichet unique pour tous vos besoins télécoms. Nous prenons tout en charge, vous vous concentrez sur votre métier.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white/5 rounded-xl p-3 md:p-4">
                    <div className="text-[#2DD4BF]">{benefit.icon}</div>
                    <span className="text-white/90 text-xs md:text-sm">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-10">
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="text-center p-4 md:p-6 bg-white/5 rounded-xl md:rounded-2xl">
                  <Building2 className="h-8 md:h-10 w-8 md:w-10 text-[#2DD4BF] mx-auto mb-3 md:mb-4" />
                  <div className="text-xl md:text-2xl font-bold text-white mb-1">TPE/PME</div>
                  <div className="text-white/60 text-xs md:text-sm">à Grands Comptes</div>
                </div>
                <div className="text-center p-4 md:p-6 bg-white/5 rounded-xl md:rounded-2xl">
                  <Network className="h-8 md:h-10 w-8 md:w-10 text-[#2DD4BF] mx-auto mb-3 md:mb-4" />
                  <div className="text-xl md:text-2xl font-bold text-white mb-1">Multi-sites</div>
                  <div className="text-white/60 text-xs md:text-sm">Connectivité nationale</div>
                </div>
                <div className="text-center p-4 md:p-6 bg-white/5 rounded-xl md:rounded-2xl">
                  <Clock className="h-8 md:h-10 w-8 md:w-10 text-[#2DD4BF] mx-auto mb-3 md:mb-4" />
                  <div className="text-xl md:text-2xl font-bold text-white mb-1">GTR 4h</div>
                  <div className="text-white/60 text-xs md:text-sm">Intervention rapide</div>
                </div>
                <div className="text-center p-4 md:p-6 bg-white/5 rounded-xl md:rounded-2xl">
                  <Lock className="h-8 md:h-10 w-8 md:w-10 text-[#2DD4BF] mx-auto mb-3 md:mb-4" />
                  <div className="text-xl md:text-2xl font-bold text-white mb-1">Sécurisé</div>
                  <div className="text-white/60 text-xs md:text-sm">Infrastructure pro</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-10 md:py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs md:text-sm text-slate-500 mb-6 md:mb-8 uppercase tracking-wider font-medium">Partenaires technologiques</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16">
            {partners.map((partner, index) => (
              <span key={index} className="text-lg md:text-xl font-bold text-slate-300">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-2xl md:rounded-3xl p-8 md:p-16">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Prêt à transformer vos télécoms ?
            </h2>
            <p className="text-base md:text-xl text-white/80 mb-8 md:mb-10 max-w-2xl mx-auto">
              Contactez-nous pour un audit gratuit de votre infrastructure et découvrez comment optimiser vos coûts télécoms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact?subject=Audit%20gratuit"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2563EB] px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg"
              >
                Audit Gratuit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="tel:0426787535"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg"
              >
                <Phone className="h-5 w-5" />
                04 26 78 75 35
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-10 bg-[#0F172A]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <img src={LOGO_URL} alt="T-Link" width="48" height="48" className="h-10 md:h-12" loading="lazy" />
            <div className="text-center md:text-left">
              <div className="text-white font-semibold mb-1 text-sm md:text-base">T-Link Network Operateur</div>
              <div className="text-white/60 text-xs md:text-sm">6 Bd des Monts d'Or, 69580 Sathonay-Camp</div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
              <a href="tel:0426787535" className="text-white font-bold text-base md:text-lg">
                04 26 78 75 35
              </a>
              <Link to="/" className="text-white/60 text-xs md:text-sm">
                tlinkoperateur.com
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPub;
