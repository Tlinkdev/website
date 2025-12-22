import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import heroImg from "../assets/pages/telephonie-overview/hero.jpg";
import { 
  BarChart3, 
  Headset, 
  Settings, 
  Users, 
  Smartphone, 
  ShieldCheck,
  Zap,
  Globe,
  Monitor,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
  Clock,
  Laptop
} from "lucide-react";

export function CentreAppel() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-900 overflow-hidden min-h-[60vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Call Center Solution Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-900/60 z-[1] bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Centre d'Appel <span className="text-accent">T-LINK CALL</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
              Une productivité hors normes et une modularité exceptionnelle pour s'adapter parfaitement à votre organisation interne et booster votre performance commerciale.
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section - High Productivity */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-bold mb-4 uppercase tracking-wider">
                <BarChart3 className="h-4 w-4" />
                Performance accrue
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                Une productivité optimisée pour votre entreprise
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Les centres d’appels déployés par T-LINK répondent à toutes les exigences techniques contemporaines, tout en bénéficiant d’une modularité exceptionnelle pour s’adapter au mieux à votre organisation interne.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-accent/30 transition-colors">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" /> Pour Vous
                  </h4>
                  <p className="text-sm text-slate-600">Augmentation des demandes traitées et meilleure fidélisation client.</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Headset className="h-4 w-4 text-primary" /> Collaborateurs
                  </h4>
                  <p className="text-sm text-slate-600">Meilleur confort de travail et outils de gestion performants.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl opacity-50" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-64 rounded-3xl overflow-hidden shadow-xl">
                    <img 
                      src="https://images.unsplash.com/photo-1521791136364-798a7bc0d262?q=80&w=2070&auto=format&fit=crop" 
                      alt="Call Center Agents" 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                  <div className="bg-primary p-8 rounded-3xl text-slate-900 shadow-xl">
                    <Clock className="h-8 w-8 mb-4 opacity-50" />
                    <div className="text-3xl font-bold">Temps Réel</div>
                    <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Gestion Attente</div>
                  </div>
                </div>
                <div className="pt-8 space-y-4">
                  <div className="bg-accent p-8 rounded-3xl text-slate-900 shadow-xl">
                    <BarChart3 className="h-8 w-8 mb-4 opacity-50" />
                    <div className="text-3xl font-bold">KPIs</div>
                    <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Statistiques</div>
                  </div>
                  <div className="h-64 rounded-3xl overflow-hidden shadow-xl">
                    <img 
                      src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop" 
                      alt="Customer Support" 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTI Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
              Couplage Informatique / Téléphonie (CTI)
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Fusionnez vos systèmes d’information et de communication pour un gain de temps et une satisfaction client inégalée.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-7 w-7 text-primary" />}
              title="Appel en 1 clic"
              description="Lancez vos appels instantanément depuis n'importe quelle application ou votre CRM."
            />
            <FeatureCard 
              icon={<Monitor className="h-7 w-7 text-accent" />}
              title="Remontée de fiche"
              description="Affichage automatique de la fiche client à l'écran lors d'un appel entrant."
            />
            <FeatureCard 
              icon={<Settings className="h-7 w-7 text-blue-500" />}
              title="Intégration CRM"
              description="Fenêtres contextuelles d’appel intégrées directement à vos outils métiers (Standard, LDAP, CRM)."
            />
            <FeatureCard 
              icon={<Users className="h-7 w-7 text-emerald-500" />}
              title="Présence Collègues"
              description="Visualisez instantanément la disponibilité de vos collaborateurs en temps réel."
            />
            <FeatureCard 
              icon={<Globe className="h-7 w-7 text-indigo-500" />}
              title="Recherche Globale"
              description="Une seule recherche dans tous vos annuaires privés et d'entreprise."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-7 w-7 text-slate-700" />}
              title="Contrôle Total"
              description="Maîtrisez l'ensemble de vos flux entrants et sortants avec une précision chirurgicale."
            />
          </div>
        </div>
      </section>

      {/* Tele-Secretariat Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <Headset className="w-full h-full text-white" />
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-accent text-sm font-bold mb-4 uppercase tracking-wider">
                  <Headset className="h-4 w-4" />
                  Télé-secrétariat
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
                  Un accueil professionnel externalisé
                </h2>
                <div className="space-y-6 text-white/80 text-lg leading-relaxed mb-10">
                  <p>
                    Votre accueil téléphonique et vos agendas sont pilotés à distance selon vos besoins de façon ponctuelle ou permanente.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Gestion agenda partagé",
                      "Prise de rendez-vous",
                      "Renseignement clients",
                      "Service à la carte"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-white/90 text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm italic">
                    Simple d’utilisation : consultez vos messages et votre agenda partout (ordinateur, tablette, smartphone).
                  </p>
                </div>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-accent text-slate-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all">
                  Découvrir le service
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative">
                <div className="absolute -inset-10 bg-accent/20 rounded-full blur-[100px] opacity-20" />
                <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
                    alt="Tele-Secretariat" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl border border-slate-100 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-8">
                Prêt à <span className="text-primary">optimiser</span> votre centre d'appels ?
              </h2>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                Nos conseillers experts sont à votre disposition pour réaliser une étude gratuite de vos flux et vous proposer la solution T-LINK CALL la plus adaptée.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/contact" className="bg-primary text-slate-900 px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20">
                  Demander une démonstration
                </Link>
                <div className="flex items-center gap-4 text-slate-900">
                  <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-slate-500">Une question ?</div>
                    <div className="font-bold text-primary">Chattez avec un expert</div>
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

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-xl transition-all duration-300 group">
      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}

export default CentreAppel;
