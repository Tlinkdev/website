import { Link } from "react-router-dom";
import { Phone, Server, Monitor, Wifi, Zap, Shield, Settings, HeartPulse, Smartphone } from "lucide-react";

// Import service images
import voipImg from "@/assets/services/voip.png";
import hebergeeImg from "@/assets/services/hebergee.png";
import unifieeImg from "@/assets/services/unifiee.png";
import xdslImg from "@/assets/services/xdsl.png";
import fibreImg from "@/assets/services/fibre.png";
import vpnImg from "@/assets/services/vpn.png";
import pbxImg from "@/assets/services/pbx.png";
import santeImg from "@/assets/services/sante.png";
import mobileImg from "@/assets/services/mobile.png";

const services = [
  {
    icon: Phone,
    title: "VoIP / SIP",
    description: "Migration vers l'IP avec qualité HD",
    image: voipImg,
    href: "/offres/telephonie/fixe-voip",
  },
  {
    icon: Server,
    title: "Hébergée",
    description: "PBX virtualisé clé en main",
    image: hebergeeImg,
    href: "/offres/telephonie/hebergee",
  },
  {
    icon: Monitor,
    title: "Unifiée",
    description: "Communication multi-supports intégrée",
    image: unifieeImg,
    href: "/offres/telephonie/unifiee",
  },
  {
    icon: Wifi,
    title: "xDSL",
    description: "Accès Internet professionnel fiable",
    image: xdslImg,
    href: "/offres/internet/xdsl",
  },
  {
    icon: Zap,
    title: "Fibre",
    description: "Très haut débit pour entreprises",
    image: fibreImg,
    href: "/offres/internet/fibre",
  },
  {
    icon: Shield,
    title: "VPN",
    description: "Interconnexion sécurisée sur mesure",
    image: vpnImg,
    href: "/offres/internet/vpn",
  },
  {
    icon: Settings,
    title: "PBX / Standards",
    description: "Équipements téléphoniques performants",
    image: pbxImg,
    href: "/offres/equipements/pbx-standard",
  },
  {
    icon: HeartPulse,
    title: "Santé",
    description: "Solutions connectées pour le médical",
    image: santeImg,
    href: "/offres/sante",
  },
  {
    icon: Smartphone,
    title: "Mobile",
    description: "Réseau mobile partout en France",
    image: mobileImg,
    href: "/offres/mobile",
  },
];

export const ServicesGrid = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Nos Services
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Des solutions professionnelles adaptées à chaque besoin
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.href}
              className="group relative h-64 rounded-2xl overflow-hidden"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/30 group-hover:from-primary/90 group-hover:via-primary/60 group-hover:to-primary/40 transition-all duration-500" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center text-center p-6 z-10">
                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-full border-2 border-white/60 flex items-center justify-center mb-4 group-hover:border-white group-hover:scale-110 transition-all duration-300 backdrop-blur-sm bg-white/10">
                  <service.icon className="h-7 w-7 text-white" strokeWidth={1.5} />
                </div>
                
                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white mb-2 tracking-wide uppercase">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-white/80 text-sm max-w-[200px] group-hover:text-white transition-colors">
                  {service.description}
                </p>
                
                {/* Hover Arrow */}
                <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-white text-xs font-medium tracking-wider uppercase">
                    Découvrir →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
