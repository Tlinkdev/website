import { Layout } from "@/components/layout/Layout";
import { Separator } from "@/components/ui/separator";
import { 
  Building2, 
  Globe, 
  Copyright, 
  AlertCircle,
  FileText,
  Mail,
  Phone,
  MapPin,
  ChevronRight
} from "lucide-react";
import { useEffect, useState } from "react";

const sections = [
  { id: "presentation", title: "1. Présentation du site", icon: Building2 },
  { id: "hebergement", title: "2. Hébergement", icon: Globe },
  { id: "propriete", title: "3. Propriété intellectuelle", icon: Copyright },
  { id: "responsabilite", title: "4. Limitations de responsabilité", icon: AlertCircle },
];

export default function MentionsLegales() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center pt-40 pb-24 overflow-hidden bg-deep-navy -mt-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.2),transparent_70%)]" />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.05]" 
                 style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white via-white/40 to-transparent" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-in fade-in duration-700">
                <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
                <span className="text-white/90 text-[14px] font-semibold tracking-wide uppercase">Cadre Légal</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white mb-6 leading-tight">
                Mentions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
                  Légales
                </span>
              </h1>
              <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
                Transparence et conformité. Retrouvez toutes les informations légales relatives à l'utilisation de notre plateforme et à notre identité d'opérateur.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Sidebar Navigation */}
              <aside className="lg:w-1/4 hidden lg:block">
                <div className="sticky top-24 space-y-2">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 px-4">
                    Navigation
                  </h3>
                  <nav className="space-y-1">
                    {sections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                            activeSection === section.id
                              ? "bg-white text-primary-blue shadow-sm ring-1 ring-slate-200"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${activeSection === section.id ? "text-primary-blue" : "text-slate-400"}`} />
                          {section.title}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* Main Content */}
              <main className="lg:w-3/4">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-8 md:p-12">
                    <div className="prose prose-slate max-w-none prose-headings:text-primary-blue prose-a:text-primary-blue hover:prose-a:text-deep-navy prose-strong:text-slate-900">
                      <p className="lead text-lg text-slate-600 mb-12">
                        En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé aux utilisateurs du site l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi.
                      </p>

                      <Separator className="my-12" />

                      {/* Section 1 */}
                      <section id="presentation" className="scroll-mt-24 mb-16">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-blue-50 rounded-lg text-primary-blue">
                            <Building2 className="w-6 h-6" />
                          </div>
                          <h2 className="m-0">1. Présentation du site</h2>
                        </div>
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex gap-4">
                              <div className="mt-1">
                                <Building2 className="w-5 h-5 text-primary-blue" />
                              </div>
                              <div>
                                <span className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Propriétaire</span>
                                <span className="text-slate-900 font-medium">T-LINK NETWORK OPERATEUR</span>
                              </div>
                            </div>
                            <div className="flex gap-4">
                              <div className="mt-1">
                                <MapPin className="w-5 h-5 text-primary-blue" />
                              </div>
                              <div>
                                <span className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Siège social</span>
                                <span className="text-slate-900 font-medium">6 Bd des Monts d'Or, 69580 Sathonay-Camp</span>
                              </div>
                            </div>
                            <div className="flex gap-4">
                              <div className="mt-1">
                                <Phone className="w-5 h-5 text-primary-blue" />
                              </div>
                              <div>
                                <span className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Téléphone</span>
                                <a href="tel:0426787535" className="text-primary-blue font-medium hover:underline">04 26 78 75 35</a>
                              </div>
                            </div>
                            <div className="flex gap-4">
                              <div className="mt-1">
                                <Mail className="w-5 h-5 text-primary-blue" />
                              </div>
                              <div>
                                <span className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Email</span>
                                <a href="mailto:contact@tlinkoperateur.com" className="text-primary-blue font-medium hover:underline">contact@t-link.fr</a>
                              </div>
                            </div>
                          </div>
                          <div className="pt-6 border-t border-slate-200">
                            <div className="flex gap-4">
                              <div className="mt-1">
                                <FileText className="w-5 h-5 text-primary-blue" />
                              </div>
                              <div>
                                <span className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Responsable de publication</span>
                                <span className="text-slate-900 font-medium">T-LINK – contact@tlinkoperateur.com</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Section 2 */}
                      <section id="hebergement" className="scroll-mt-24 mb-16">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-blue-50 rounded-lg text-primary-blue">
                            <Globe className="w-6 h-6" />
                          </div>
                          <h2 className="m-0">2. Hébergement</h2>
                        </div>
                        <p>
                          Le site est hébergé par la société <strong>Vercel Inc.</strong>, dont le siège social est situé :
                        </p>
                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex gap-4">
                          <MapPin className="w-5 h-5 text-primary-blue mt-1 shrink-0" />
                          <p className="m-0 text-slate-700">
                            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
                          </p>
                        </div>
                      </section>

                      {/* Section 3 */}
                      <section id="propriete" className="scroll-mt-24 mb-16">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-blue-50 rounded-lg text-primary-blue">
                            <Copyright className="w-6 h-6" />
                          </div>
                          <h2 className="m-0">3. Propriété intellectuelle</h2>
                        </div>
                        <p>
                          T-LINK est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes, sons, logiciels.
                        </p>
                        <p>
                          Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de T-LINK.
                        </p>
                        <p>
                          Toute exploitation non autorisée du site ou de l'un quelconque des éléments qu'il contient sera considérée comme constitutive d'une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.
                        </p>
                      </section>

                      {/* Section 4 */}
                      <section id="responsabilite" className="scroll-mt-24">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-blue-50 rounded-lg text-primary-blue">
                            <AlertCircle className="w-6 h-6" />
                          </div>
                          <h2 className="m-0">4. Limitations de responsabilité</h2>
                        </div>
                        <p>
                          T-LINK ne pourra être tenue responsable des dommages directs et indirects causés au matériel de l'utilisateur, lors de l'accès au site, et résultant soit de l'utilisation d'un matériel ne répondant pas aux spécifications indiquées au point 4, soit de l'apparition d'un bug ou d'une incompatibilité.
                        </p>
                        <p>
                          T-LINK ne pourra également être tenue responsable des dommages indirects (tels par exemple qu'une perte de marché ou perte d'une chance) consécutifs à l'utilisation du site.
                        </p>
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mt-8">
                          <p className="m-0 text-primary-blue text-sm italic">
                            Des espaces interactifs (possibilité de poser des questions dans l'espace contact) sont à la disposition des utilisateurs. T-LINK se réserve le droit de supprimer, sans mise en demeure préalable, tout contenu déposé dans cet espace qui contreviendrait à la législation applicable en France.
                          </p>
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
