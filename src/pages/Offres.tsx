import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Phone, Globe, Laptop, Smartphone, ArrowRight, Shield, HeartPulse, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from '@/assets/home/hero-bg.png';

export const Offres = () => {
  const offerSections = [
    {
      title: "Téléphonie",
      description: "Des solutions de communication modernes et performantes pour votre entreprise.",
      icon: <Phone className="h-8 w-8 text-primary" />,
      color: "bg-blue-50",
      items: [
        { label: "Fixe VoIP / SIP", href: "/offres/telephonie/voip-sip", description: "Standard téléphonique IP flexible." },
        { label: "Téléphonie hébergée", href: "/offres/telephonie/hebergee", description: "Votre standard dans le cloud." },
        { label: "Téléphonie unifiée", href: "/offres/telephonie/unifiee", description: "Collaborer sans limites." },
      ],
    },
    {
      title: "Internet & Réseaux",
      description: "Une connectivité ultra-rapide et sécurisée adaptée à vos besoins réels.",
      icon: <Globe className="h-8 w-8 text-primary" />,
      color: "bg-emerald-50",
      items: [
        { label: "Fibre Optique", href: "/offres/internet/fibre", description: "Le très haut débit dédié ou mutualisé." },
        { label: "xDSL", href: "/offres/internet/xdsl", description: "Liaisons ADSL et VDSL stables." },
        { label: "VPN", href: "/offres/internet/vpn", description: "Interconnectez vos sites en toute sécurité." },
      ],
    },
    {
      title: "Équipements & Solutions",
      description: "Le matériel et les logiciels pour optimiser votre productivité.",
      icon: <Laptop className="h-8 w-8 text-primary" />,
      color: "bg-purple-50",
      items: [
        { label: "PBX – Standard", href: "/offres/equipements/pbx-standard", description: "Systèmes de communication sur site." },
        { label: "Centre d'appel", href: "/offres/equipements/centre-appel", description: "Gérez vos flux d'appels entrants." },
        { label: "Santé", href: "/offres/equipements/sante", description: "Solutions dédiées au secteur médical." },
        { label: "Sécurité", href: "/offres/equipements/securite", description: "Protections réseaux et pare-feu." },
      ],
    },
    {
      title: "Mobile",
      description: "Restez connecté partout avec nos forfaits mobiles professionnels.",
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      color: "bg-orange-50",
      items: [
        { label: "Forfaits Mobiles", href: "/offres/mobile", description: "Large gamme de forfaits voix et data." },
      ],
    },
  ];

  return (
    <Layout>
      <div className="flex flex-col">
        {/* Banner / Hero simplified for Offres */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-slate-900 -mt-20">
            {/* Background Image */}
            <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
            style={{ 
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40" />
          
            <div className="container mx-auto px-4 relative z-10 pt-10">
                <div className="max-w-3xl">
                    <h1 className="text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white mb-6 leading-tight">
                        Nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">Offres & Solutions</span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-2xl">
                        Découvrez notre gamme complète de services télécoms conçus pour booster la performance de votre entreprise.
                    </p>
                </div>
            </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {offerSections.map((section, idx) => (
                <div key={idx} className="group p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl ${section.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {section.description}
                  </p>
                  
                  <div className="space-y-4">
                    {section.items.map((item, iIdx) => (
                      <Link 
                        key={iIdx} 
                        to={item.href}
                        className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group/item"
                      >
                        <div className="mt-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-slate-900 font-semibold mb-1 flex items-center gap-2 group-hover/item:text-primary transition-colors">
                            {item.label}
                            <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                          </h3>
                          <p className="text-slate-500 text-sm">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Besoin d'une offre sur mesure ?</h2>
            <p className="text-slate-600 mb-10 max-w-2xl mx-auto">
              Nos experts sont là pour vous accompagner et construire avec vous la solution qui correspond exactement à vos besoins.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/contact" 
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20"
              >
                Nous contacter
              </Link>
              <a 
                href="tel:0100000000" 
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
              >
                01 02 03 04 05
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Offres;
