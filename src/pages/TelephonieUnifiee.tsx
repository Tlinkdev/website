import React from "react";
import { Layout } from "@/components/layout/Layout";
import heroImg from "../assets/pages/telephonie-unifiee/hero.jpg";
import commImg from "../assets/pages/telephonie-unifiee/comm.jpg";
import mobileImg from "../assets/services/connectivity.jpg";
import { 
  MessageSquare, 
  Video, 
  Users, 
  Smartphone, 
  Monitor,
  LayoutGrid,
  Zap,
  CheckCircle2,
  Globe,
  Share2,
  ArrowRight
} from "lucide-react";

export function TelephonieUnifiee() {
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
              <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Collaboration Sans Limites</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-in slide-in-from-bottom-8 duration-700">
              Téléphonie <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">Unifiée</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[1.125rem] lg:text-[1.25rem] text-white/70 mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-10 duration-700">
              Vos besoins de communication évoluent avec votre entreprise. Optimisez votre productivité avec une convergence totale Fixe-Mobile.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-16 animate-in slide-in-from-bottom-12 duration-700">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB]/90 transition-all shadow-[0_20px_25px_-5px_rgba(37,99,235,0.3)] hover:-translate-y-1"
              >
                  Essayer la solution
                  <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Téléphonie Unifiée et Convergence */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-bold mb-4 uppercase tracking-wider">
                <LayoutGrid className="h-4 w-4" />
                Tout-en-un
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                Téléphonie Unifiée et Convergence
              </h2>
              <div className="space-y-6 text-[#64748B] text-lg leading-relaxed">
                <p>
                  Accroissement du nombre de lignes, standard téléphonique, serveur vocal interactif, gestion du flux d'appels, interconnexions distantes... l'évolution de votre entreprise passe forcément par l'évolution de votre téléphonie.
                </p>
                <p>
                  En tant qu'opérateur télécoms Pure Player, nous proposons une solution de communications unifiées tout IP dernière génération. Tous les modes de communication de vos collaborateurs sont regroupés en un seul et même endroit.
                </p>
                <div className="bg-[#F8FAFC] border-l-4 border-[#2563EB] p-8 rounded-r-3xl shadow-sm">
                  <p className="font-medium text-[#0F172A] italic text-xl">
                    "E-mail, téléphone, fax, messagerie instantanée, vidéoconférence, collaboration web... un seul outil pour tout gérer."
                  </p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#2DD4BF]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative bg-[#F8FAFC] p-8 rounded-[3rem] border border-slate-100 shadow-2xl max-w-lg mx-auto overflow-hidden">
                <img 
                  src={commImg} 
                  alt="Communications unifiées"
                  className="rounded-2xl w-full h-auto object-cover mb-8 shadow-sm"
                />
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <CheckCircle2 className="h-7 w-7 text-[#2DD4BF] mb-3" />
                    <span className="block font-bold text-[#0F172A] text-sm">Productivité</span>
                    <span className="text-xs text-[#64748B]">Flux simplifiés</span>
                  </div>
                  <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <CheckCircle2 className="h-7 w-7 text-[#2DD4BF] mb-3" />
                    <span className="block font-bold text-[#0F172A] text-sm">Simplicité</span>
                    <span className="text-xs text-[#64748B]">Interface unique</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* La Mobilité */}
      <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center flex-row-reverse">
            <div className="lg:order-2">
              <div className="inline-flex items-center gap-2 text-[#2DD4BF] text-sm font-bold mb-4 uppercase tracking-wider">
                <Smartphone className="h-4 w-4" />
                Liberté totale
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
                La mobilité au service du rendement
              </h2>
              <div className="space-y-6 text-[#64748B] text-lg leading-relaxed">
                <p>
                  Vous profitez d'une téléphonie homogène au sein de votre entreprise, avec les mêmes services pour tous vos collaborateurs, qu'ils soient équipés d'un fixe, d'un mobile ou des deux.
                </p>
                <p>
                  La convergence vous permet de communiquer un seul numéro à vos correspondants : vous êtes joignable partout. Une seule messagerie pour tous vos messages, consultables même en déplacement.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  {[
                    "Numéro unique Fixe/Mobile",
                    "Messagerie unifiée",
                    "Conférences instantanées",
                    "Partage de documents"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2DD4BF]/10 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-[#2DD4BF]" />
                      </div>
                      <span className="text-[#0F172A] font-semibold text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:order-1 relative group">
                <div className="absolute -inset-4 bg-[#2563EB]/5 rounded-[3rem] blur-3xl opacity-50 transition-opacity group-hover:opacity-70" />
                <div className="relative bg-white p-4 rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
                  <img 
                    src={mobileImg} 
                    alt="Mobilité entreprise"
                    className="rounded-[2.5rem] w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/20 to-transparent" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages / Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0F172A] mb-8 leading-tight">
              Une interface unique pour tous vos outils
            </h2>
            <p className="text-[#64748B] text-lg leading-relaxed">
              Regroupez l'ensemble de vos communications pour gagner en réactivité et en confort de travail quotidien.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<MessageSquare className="h-7 w-7 text-[#2563EB]" />}
              title="Messagerie Instantanée"
              description="Échangez en temps réel avec vos collaborateurs, où qu'ils soient."
              color="#2563EB"
            />
            <FeatureCard 
              icon={<Video className="h-7 w-7 text-[#2DD4BF]" />}
              title="Vidéoconférence"
              description="Organisez des réunions virtuelles HD en un clic sans logiciel complexe."
              color="#2DD4BF"
            />
            <FeatureCard 
              icon={<Monitor className="h-7 w-7 text-[#2563EB]" />}
              title="Softphone"
              description="Utilisez votre ordinateur comme un véritable téléphone d'entreprise pro."
              color="#2563EB"
            />
            <FeatureCard 
              icon={<Share2 className="h-7 w-7 text-[#2DD4BF]" />}
              title="Collaboration Web"
              description="Partagez vos écrans et travaillez ensemble sur vos documents vitales."
              color="#2DD4BF"
            />
          </div>
        </div>
      </section>

      {/* Closing CTA/Info Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-[#0F172A] rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <Globe className="w-full h-full text-white" />
            </div>
            
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                L'avenir de votre téléphonie est <span className="text-[#2DD4BF]">ici</span>
              </h2>
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6 text-white/80 text-lg leading-relaxed">
                  <p>
                    Plus de problème de joignabilité, votre téléphone est directement intégré à votre poste de travail. Au bureau comme en déplacement, votre poste vous suit partout.
                  </p>
                </div>
                <div className="space-y-6 text-white/80 text-lg leading-relaxed">
                  <p>
                    Compatible avec smartphones et tablettes, les communications unifiées constituent l'avenir de la téléphonie d'entreprise, de la TPE aux grands groupes.
                  </p>
                </div>
              </div>
              
              <div className="mt-16 flex flex-wrap gap-12 border-t border-white/10 pt-10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <Zap className="h-7 w-7 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <span className="block font-bold text-white text-2xl tracking-tight">PRODUCTIVITÉ</span>
                    <span className="text-sm text-white/50 uppercase tracking-widest">Équipes boostées</span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <Users className="h-7 w-7 text-[#2563EB]" />
                  </div>
                  <div>
                    <span className="block font-bold text-white text-2xl tracking-tight">COLLABORATION</span>
                    <span className="text-sm text-white/50 uppercase tracking-widest">Interactions fluides</span>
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

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500" style={{ color }}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#0F172A] mb-4">{title}</h3>
      <p className="text-[#64748B] leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}

export default TelephonieUnifiee;
