import React from "react";
import { Layout } from "@/components/layout/Layout";
import heroImg from "../assets/pages/voip-sip/hero.png";
import trunkImg from "../assets/services/connectivity.jpg";
import { 
  Signal, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  AlertTriangle,
  Zap,
  Network,
  Cloud,
  CheckCircle2
} from "lucide-react";

export function VoipSip() {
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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Téléphonie Professionnelle</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              Offre VoIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">SIP Classic</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              L'outil indispensable au développement de votre société. Préparez votre migration vers la téléphonie du futur.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Demander une étude
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Fin du Cuivre Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-[#FFF7ED] border border-orange-100 rounded-[3rem] p-8 md:p-16 overflow-hidden relative shadow-sm">
            <div className="absolute top-0 right-0 p-12 opacity-5">
              <AlertTriangle className="w-96 h-96 text-orange-500" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-8">
                <AlertTriangle className="h-4 w-4" />
                INFRASTRUCTURE HISTORIQUE
              </div>
              
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8">
                Le cuivre, bientôt la fin ?
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-16">
                <div>
                  <p className="text-[#64748B] text-lg leading-relaxed mb-8">
                    Les lignes analogiques et numériques répondent à des besoins basiques de téléphonie pour les entreprises. Le raccordement à notre réseau se fait via l'infrastructure cuivre de l'opérateur historique.
                  </p>
                  <p className="text-[#64748B] text-lg leading-relaxed">
                    Très simples à déployer ou à transférer vers T-LINK via un simple changement administratif, elles restent utiles pour les petites configurations même si d'autres solutions de téléphonie sont amenées à les remplacer à terme.
                  </p>
                </div>
                
                <div className="space-y-8">
                  <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-orange-200/50 transition-all hover:shadow-md">
                    <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Signal className="h-7 w-7 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0F172A] mb-2">Lignes Numériques (T0)</h3>
                      <p className="text-[#64748B] text-sm leading-relaxed">Acheminement des communications depuis des PABX numériques. Chaque ligne offre deux communications simultanées.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-orange-200/50 transition-all hover:shadow-md">
                    <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Zap className="h-7 w-7 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0F172A] mb-2">Solutions de Remplacement</h3>
                      <p className="text-[#64748B] text-sm leading-relaxed">VoIP, Trunk SIP, carte SIM... Préparez dès maintenant votre migration vers les technologies modernes.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trunk SIP Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-[#2563EB]/10 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white">
                  <img 
                    src={trunkImg} 
                    alt="Le Trunk SIP"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <Network className="h-4 w-4" />
                Connectivité Avancée
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Le Trunk SIP : La passerelle vers le futur
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed mb-6">
                L'offre Téléphonie sur IP de T-LINK est une solution permettant aux entreprises disposant d'un standard téléphonique (PABX traditionnel ou IPBX) d'acheminer leurs appels en utilisant le réseau haut débit (SDSL / fibre optique).
              </p>
              <p className="text-[#64748B] text-lg leading-relaxed mb-10">
                Une fois la solution mise en place, vos communications transitent sur le réseau IP T-LINK et non plus sur les réseaux traditionnels.
              </p>
              
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                {[
                  "Économies sur abonnements",
                  "Migration douce vers l'IP",
                  "Qualité voix HD",
                  "Évolutivité des canaux"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#2DD4BF]" />
                    <span className="text-[#0F172A] font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* VoIP Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[#2DD4BF] text-sm font-bold mb-4 uppercase tracking-wider">
              <Cloud className="h-4 w-4" />
              Services Cloud
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8">
              La VoIP : La liberté de communiquer
            </h2>
            <p className="text-[#64748B] text-lg leading-relaxed">
              Une ère nouvelle s'ouvre à vous avec des services à la carte. La téléphonie sur IP est une solution clés-en-main, administrable en temps réel, qui ne nécessite pas d'investissement matériel.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <VoipCard 
              icon={<Cpu className="h-7 w-7 text-[#2563EB]" />}
              title="Clés-en-main"
              description="Prête à l'emploi, déployable en un clic seulement. Aucun investissement lourd en matériel."
              color="#2563EB"
            />
            <VoipCard 
              icon={<ShieldCheck className="h-7 w-7 text-[#2DD4BF]" />}
              title="Optimisation"
              description="De l'optimisation de votre standard aux redirections d'appels, maximisez votre taux de réponse."
              color="#2DD4BF"
            />
            <VoipCard 
              icon={<Zap className="h-7 w-7 text-[#2563EB]" />}
              title="Productivité"
              description="Améliorez votre productivité et devenez plus compétitif grâce à une technologie agile."
              color="#2563EB"
            />
          </div>
          
          <div className="mt-20 text-center">
            <div className="relative group inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#2563EB] to-[#2DD4BF] rounded-3xl blur opacity-25 group-hover:opacity-40 transition" />
              <div className="relative p-10 bg-[#0F172A] rounded-3xl text-white max-w-2xl border border-white/10">
                <p className="text-xl font-medium italic leading-relaxed">
                  "Déployable avec un délai de mise en place plus court que le temps pris pour lire ce texte."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function VoipCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="group p-8 rounded-[2.5rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
      <div className={`w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`} style={{ color }}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#0F172A] mb-4">{title}</h3>
      <p className="text-[#64748B] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default VoipSip;
