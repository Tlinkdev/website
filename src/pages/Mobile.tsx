import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  Zap, 
  Globe2, 
  BarChart3, 
  Repeat, 
  Users2, 
  Network, 
  ShieldCheck, 
  ArrowUpRight,
  MonitorSmartphone,
  CheckCircle2,
  Signal,
  CreditCard,
  MessageSquare
} from "lucide-react";

export function Mobile() {
  return (
    <Layout>
      {/* 1️⃣ Hero Section (STRICT REUSE) */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[70vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=2074&auto=format&fit=crop" 
            alt="Corporate Mobility Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40 z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2DD4BF]/20 via-transparent to-transparent z-[1]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-in fade-in duration-700">
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Performance & Flexibilité</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white mb-6 leading-tight">
              Offre <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
                Mobile
              </span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
              Mettez la mobilité au cœur de la collaboration avec des solutions connectées pensées pour l'efficacité des entreprises.
            </p>
            <div className="mt-10">
               <Link to="/contact" className="inline-flex items-center gap-2 bg-[#2DD4BF] text-[#0F172A] px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all shadow-lg">
                Demander un devis mobile
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2️⃣ Section – La mobilité au service de votre productivité (Dynamic Editorial Layout) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full lg:w-1/2 space-y-8 relative">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
                <MonitorSmartphone className="h-4 w-4" />
                Mobilité d'entreprise
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 leading-tight">
                Une productivité <span className="text-primary italic font-serif">sans frontières</span> ni limites
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Nos solutions de téléphonie mobile simplifient le quotidien de vos équipes. En proposant des outils de communication prêts à l'emploi, nous assurons une continuité d'activité totale, que vous soyez au bureau ou en déplacement.
              </p>
              
              <div className="space-y-6">
                {[
                  { 
                    title: "Solutions Clés-en-main", 
                    desc: "Déploiement immédiat de vos lignes professionnelles sans complexité technique.",
                    icon: <CheckCircle2 className="text-[#2DD4BF]" />
                  },
                  { 
                    title: "Maîtrise des Coûts", 
                    desc: "Pilotez l'intégralité de votre parc mobile via une plateforme de gestion dédiée et intuitive.",
                    icon: <BarChart3 className="text-[#2DD4BF]" />
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100 items-start hover:shadow-md transition-shadow">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed italic">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                   <div className="rounded-[2.5rem] overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500">
                      <img 
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                        alt="Collaboration 1" 
                        className="w-full h-64 object-cover"
                      />
                   </div>
                   <div className="bg-[#0F172A] p-8 rounded-[2.5rem] text-white">
                      <p className="text-3xl font-bold text-[#2DD4BF] mb-2">100%</p>
                      <p className="text-sm text-white/70 italic font-medium">Disponibilité garantie pour vos clients</p>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-primary p-8 rounded-[2.5rem] text-white">
                      <Zap className="h-8 w-8 mb-4 opacity-50" />
                      <p className="text-xl font-bold leading-tight">Accompagnement Expert T-Link</p>
                   </div>
                   <div className="rounded-[2.5rem] overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500">
                      <img 
                        src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop" 
                        alt="Collaboration 2" 
                        className="w-full h-80 object-cover"
                      />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Section – À chacun son forfait (Innovative Profiles Layout) */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              À chacun son <span className="text-primary italic">profil de mobilité</span>
            </h2>
            <p className="text-slate-600 text-lg">
              Du voyageur international au collaborateur sédentaire, nous avons l'offre qui s'adapte à votre consommation réelle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Usage Occasionnel",
                features: ["Paiement à l'usage", "4G incluse gratuitement", "Accès plateforme gestion"],
                icon: <Smartphone />,
                color: "bg-white"
              },
              {
                title: "Grand Consommateur",
                features: ["Forfaits illimités", "Réseaux Premium au choix", "Convergence messagerie"],
                icon: <Signal />,
                color: "bg-slate-900",
                isDark: true
              },
              {
                title: "Voyageur Business",
                features: ["Options internationales", "Zone 1 sans roaming", "Services innovants"],
                icon: <Globe2 />,
                color: "bg-white"
              }
            ].map((card, i) => (
              <div key={i} className={`p-10 rounded-[3rem] shadow-sm border border-slate-100 relative group overflow-hidden transition-all hover:-translate-y-2 hover:shadow-xl ${card.color} ${card.isDark ? 'text-white' : 'text-slate-900'}`}>
                {card.isDark && (
                   <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Network className="h-24 w-24" />
                   </div>
                )}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${card.isDark ? 'bg-white/10' : 'bg-primary/10'}`}>
                  {React.cloneElement(card.icon as React.ReactElement, { className: `h-7 w-7 ${card.isDark ? 'text-[#2DD4BF]' : 'text-primary'}` })}
                </div>
                <h4 className="text-2xl font-bold mb-6">{card.title}</h4>
                <ul className="space-y-4 mb-8">
                  {card.features.map((feat, fi) => (
                    <li key={fi} className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${card.isDark ? 'bg-[#2DD4BF]' : 'bg-primary'}`} />
                      <span className={`text-sm font-medium ${card.isDark ? 'text-white/70' : 'text-slate-600'}`}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-slate-100/10">
                   <p className={`text-xs uppercase tracking-widest font-bold ${card.isDark ? 'text-white/40' : 'text-slate-400'}`}>Technologie Convergence</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ Section – Changez d’opérateur sans contrainte (Visual Storytelling Layout) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-6 pt-12">
                     <div className="bg-gradient-to-br from-primary to-accent p-1 rounded-[2.5rem] shadow-xl">
                        <div className="bg-white p-8 rounded-[2.3rem] text-center">
                           <Repeat className="h-10 w-10 text-primary mx-auto mb-4" />
                           <p className="font-bold text-slate-900">Portabilité Totale</p>
                           <p className="text-xs text-slate-400 mt-2 italic whitespace-nowrap">Gardez votre numéro actuel</p>
                        </div>
                     </div>
                     <div className="rounded-[2.5rem] overflow-hidden h-64 shadow-2xl">
                        <img 
                          src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop" 
                          alt="Connectivity" 
                          className="w-full h-full object-cover"
                        />
                     </div>
                  </div>
                  <div className="space-y-6">
                     <div className="rounded-[2.5rem] overflow-hidden h-96 shadow-2xl">
                        <img 
                          src="https://images.unsplash.com/photo-1516321318423-f06f85e50dbb?q=80&w=2070&auto=format&fit=crop" 
                          alt="Digital Work" 
                          className="w-full h-full object-cover"
                        />
                     </div>
                     <div className="bg-[#0F172A] p-8 rounded-[2.5rem] text-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                           <Signal className="h-6 w-6 text-[#2DD4BF]" />
                        </div>
                        <div>
                           <p className="font-bold">Réseau Mobile N°1*</p>
                           <p className="text-xs text-white/50 italic">Qualité et stabilité premium</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="lg:pl-10 space-y-8">
              <div className="inline-flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 text-primary font-bold text-sm">
                <Repeat className="h-4 w-4" />
                TRANSITION FLUIDE
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 leading-tight">
                Changez d’opérateur <span className="text-primary italic font-serif">en toute sérénité</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Ne laissez pas le changement de numéro freiner votre compétitivité. Avec T-Link, bénéficiez de forfaits uniformisés et de tarifs dégressifs tout en conservant vos numéros actuels via la portabilité.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <p className="text-3xl font-bold text-slate-900 tracking-tighter">+ de Gigas</p>
                    <p className="text-sm font-medium text-slate-500 italic">De nouveaux gigas pour booster vos usages quotidiens.</p>
                 </div>
                 <div className="space-y-2">
                    <p className="text-3xl font-bold text-[#2DD4BF] tracking-tighter">- d'euros</p>
                    <p className="text-sm font-medium text-slate-500 italic">Optimisation tarifaire sur l'ensemble de votre parc.</p>
                 </div>
              </div>
              
              <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                 <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-accent" />
                    Services Innovants Inclus
                 </h4>
                 <div className="grid grid-cols-2 gap-4">
                    {["Messagerie Vocale Visuelle", "MMS Professionnels", "Partage de connexion", "Journal unifié"].map((s, i) => (
                       <div key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium italic">
                          <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" />
                          {s}
                       </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Section – Des forfaits qui s’adaptent à votre consommation (Modular Grid Layout) */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
         {/* Decorative grid */}
         <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
               <defs>
                  <pattern id="gridMobile" width="40" height="40" patternUnits="userSpaceOnUse">
                     <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                  </pattern>
               </defs>
               <rect width="100%" height="100%" fill="url(#gridMobile)" />
            </svg>
         </div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-end mb-20">
               <div className="lg:w-2/3">
                  <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                     Une flexibilité totale <br /> <span className="text-[#2DD4BF]">selon vos usages</span>
                  </h2>
                  <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
                     Que vous soyez adepte de SMS/MMS, grand parleur ou utilisateur « Datavore », notre diversité de forfaits s'adapte précisément à la réalité de chaque collaborateur.
                  </p>
               </div>
               <div className="lg:w-1/3 text-right">
                  <div className="inline-flex flex-col items-end">
                     <div className="text-5xl font-black text-white/5 uppercase italic leading-none">Usage</div>
                     <div className="text-3xl font-bold text-[#2DD4BF]">Sur-mesure</div>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { 
                    label: "Communication", 
                    title: "Voix Illimitée", 
                    desc: "Appels sans compter en Zone 1* pour vos équipes mobiles.",
                    icon: <Users2 />,
                    color: "bg-white/5 border-white/10"
                  },
                  { 
                    label: "Data", 
                    title: "Forfait Datavore", 
                    desc: "Restez connecté partout avec une enveloppe data généreuse.",
                    icon: <Zap />,
                    color: "bg-primary border-primary/20",
                    isHighlight: true
                  },
                  { 
                    label: "Roaming", 
                    title: "Europe Zone 1", 
                    desc: "Communiquez en Europe sans surcoût ni hors-forfait inattendu.",
                    icon: <Globe2 />,
                    color: "bg-white/5 border-white/10"
                  },
                  { 
                    label: "Média", 
                    title: "SMS/MMS Pro", 
                    desc: "L'essentiel de la messagerie instantanée pour vos parcs.",
                    icon: <MessageSquare />,
                    color: "bg-white/5 border-white/10"
                  }
               ].map((box, i) => (
                  <div key={i} className={`p-8 rounded-[2.5rem] border backdrop-blur-sm transition-all hover:-translate-y-2 hover:bg-white/10 ${box.color}`}>
                     <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${box.isHighlight ? 'bg-white/20' : 'bg-white/5'}`}>
                        {React.cloneElement(box.icon as React.ReactElement, { className: "h-6 w-6 text-[#2DD4BF]" })}
                     </div>
                     <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2">{box.label}</p>
                     <h4 className="text-xl font-bold mb-3">{box.title}</h4>
                     <p className="text-sm text-white/50 italic leading-relaxed">{box.desc}</p>
                  </div>
               ))}
            </div>

            <div className="mt-16 bg-[#2DD4BF]/5 border border-[#2DD4BF]/10 rounded-[3rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-[#2DD4BF]/20 flex items-center justify-center shrink-0">
                     <CreditCard className="h-8 w-8 text-[#2DD4BF]" />
                  </div>
                  <div>
                     <h5 className="text-xl font-bold">Pas de frais cachés</h5>
                     <p className="text-white/40 italic">Une facturation transparente et une visibilité directe sur vos consommations.</p>
                  </div>
               </div>
               <Link to="/contact" className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl">
                  Analyser mon parc mobile
               </Link>
            </div>
         </div>
      </section>

      {/* 6️⃣ Final Call to Action */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-[#0F172A] rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
            {/* Background design */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
               <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px]" />
               <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent blur-[150px]" />
            </div>

            <div className="max-w-3xl relative z-10">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-8 leading-[1.1]">
                Une offre mobile pensée pour la <span className="text-[#2DD4BF]">performance</span> des entreprises
              </h2>
              <p className="text-white/70 text-lg mb-12 leading-relaxed">
                Contactez notre équipe commerciale pour trouver l’offre qui correspond précisément à vos besoins de connectivité et de mobilité.
              </p>
              
              <div className="flex flex-wrap gap-8 items-center">
                 <Link to="/contact" className="bg-[#2DD4BF] text-[#0F172A] px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-[#2DD4BF]/10">
                  Contacter un expert mobile
                 </Link>
                 
                 <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
                       <ShieldCheck className="h-5 w-5 text-[#2DD4BF]" />
                    </div>
                    <div>
                       <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Solutions Certifiées</p>
                       <p className="text-white font-bold italic">Réseaux Premium Professionnels</p>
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

export default Mobile;
