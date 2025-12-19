import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Phone, 
  Database, 
  MonitorSmartphone, 
  Wifi, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  Smartphone,
  ArrowRight
} from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
  href: string;
  overlayColor: string;
}

const services: ServiceCardProps[] = [
  {
    title: "VoIP / SIP",
    description: "Migration vers l'IP avec qualité HD",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/voip-0iR5zpLi-11.png",
    icon: Phone,
    href: "/offres/telephonie/voip-sip",
    overlayColor: "from-blue-600/80 to-blue-800/80"
  },
  {
    title: "Hébergée",
    description: "PBX virtualisé clé en main",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/hebergee-DKkp8Ops-12.png",
    icon: Database,
    href: "/offres/telephonie/hebergee",
    overlayColor: "from-indigo-600/80 to-indigo-800/80"
  },
  {
    title: "Unifiée",
    description: "Communication multi-supports intégrée",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/unifiee-C1qY_pcP-13.png",
    icon: MonitorSmartphone,
    href: "/offres/telephonie/unifiee",
    overlayColor: "from-purple-600/80 to-purple-800/80"
  },
  {
    title: "xDSL",
    description: "Accès Internet professionnel fiable",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/xdsl-BoNstIkd-14.png",
    icon: Wifi,
    href: "/offres/internet/xdsl",
    overlayColor: "from-sky-600/80 to-sky-800/80"
  },
  {
    title: "Fibre",
    description: "Très haut débit pour entreprises",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/fibre-Bw4Zyhhu-15.png",
    icon: Zap,
    href: "/offres/internet/fibre",
    overlayColor: "from-cyan-600/80 to-cyan-800/80"
  },
  {
    title: "VPN",
    description: "Interconnexion sécurisée sur mesure",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/vpn-CSVtXSwL-16.png",
    icon: ShieldCheck,
    href: "/offres/internet/vpn",
    overlayColor: "from-slate-700/80 to-slate-900/80"
  },
  {
    title: "PBX / Standards",
    description: "Équipements téléphoniques performants",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/pbx-CPgV9ypE-17.png",
    icon: Cpu,
    href: "/offres/equipements/pbx",
    overlayColor: "from-blue-700/80 to-blue-900/80"
  },
  {
    title: "Santé",
    description: "Solutions connectées pour le médical",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/sante-k4jF5nH0-18.png",
    icon: Activity,
    href: "/offres/equipements/sante",
    overlayColor: "from-emerald-600/80 to-emerald-800/80"
  },
  {
    title: "Mobile",
    description: "Réseau mobile partout en France",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/mobile-DP6kD18e-19.png",
    icon: Smartphone,
    href: "/offres/mobile",
    overlayColor: "from-blue-600/80 to-blue-700/80"
  }
];

const ServicesCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[2.5rem] font-bold text-[#0F172A] mb-4 leading-tight">
              Nos <span className="text-[#2563EB]">Services</span>
            </h2>
            <p className="text-[1.125rem] text-[#64748B] leading-relaxed">
              Des solutions professionnelles adaptées à chaque besoin de votre entreprise
            </p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className={`w-12 h-12 rounded-xl border border-border bg-white flex items-center justify-center text-[#0F172A] transition-all duration-300 shadow-sm ${
                canScrollPrev 
                  ? "hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] cursor-pointer" 
                  : "opacity-50 cursor-not-allowed"
              }`}
              aria-label="Précédent"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className={`w-12 h-12 rounded-xl border border-border bg-white flex items-center justify-center text-[#0F172A] transition-all duration-300 shadow-sm ${
                canScrollNext 
                  ? "hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] cursor-pointer" 
                  : "opacity-50 cursor-not-allowed"
              }`}
              aria-label="Suivant"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div className="overflow-visible" ref={emblaRef}>
          <div className="flex gap-6">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="flex-[0_0_85%] md:flex-[0_0_45%] lg:flex-[0_0_31%] min-w-0"
              >
                <a 
                  href={service.href}
                  className="group block relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border/50 hover:border-[#2563EB]/30 h-full flex flex-col"
                >
                  {/* Top Image Part */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.overlayColor} opacity-70 group-hover:opacity-85 transition-opacity duration-500`}></div>
                    
                    {/* Floating Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                        <service.icon className="h-8 w-8 text-white" strokeWidth={1.75} />
                      </div>
                    </div>
                  </div>

                  {/* Content Part */}
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-xl text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#64748B] text-sm leading-relaxed mb-6 flex-1">
                      {service.description}
                    </p>
                    
                    {/* Interactive Footer */}
                    <div className="flex items-center text-[#2563EB] text-sm font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
