import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Globe, Shield, Headphones } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import telecomIllustration from "@/assets/telecom-illustration.png";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-foreground/60" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 animate-slide-up leading-tight">
            VoIP, Fibre, Cloud &<br />
            Communication Unifiée
          </h1>
          <p className="text-lg lg:text-xl text-white/80 mb-10 animate-slide-up max-w-2xl mx-auto" style={{ animationDelay: "0.1s" }}>
            Notre métier est de vous accompagner dans votre transition digitale
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Contactez-nous
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/offres"
              className="inline-flex items-center gap-2 border border-white/30 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-medium hover:bg-white/20 transition-all"
            >
              Découvrir nos offres
            </Link>
          </div>
        </div>
      </section>

      {/* About Section - Inspired by reference */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Un Opérateur Dédié au Monde Professionnel
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Opérateur télécom, T-linK est présent sur le segment de la communication et de la transition vers l'Internet Protocole. 
              T-linK se place dans une démarche d'innovation continue pour offrir un réseau capable d'absorber la hausse spectaculaire 
              des usages internet, proposer des services à forte valeur ajoutée et de vous accompagner dans cette transformation digitale.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/t-link/societe"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all hover:-translate-y-0.5"
              >
                À propos de T-Link
              </Link>
              <Link
                to="/offres/internet/fibre"
                className="inline-flex items-center gap-2 border-2 border-foreground/20 text-foreground px-8 py-4 rounded-lg font-medium hover:border-primary hover:text-primary transition-all"
              >
                Accès Fibre
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section - Text left, illustration right */}
      <section className="py-24 bg-surface-subtle">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Nos Solutions de Télécommunications
              </h2>
              <div className="w-20 h-1 bg-primary mb-8 rounded-full" />
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                T-linK accompagne tous les professionnels sur l'ensemble de leurs projets de télécommunications : 
                téléphonie fixe et mobile, VoIP, Fibre optique, Firewall et Matériel Téléphonique. Des solutions 
                orientées DATA pour vous apporter une connectivité optimale.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Vous disposez d'un guichet unique, T-linK prend absolument tout en charge, 
                vous n'avez pas à vous soucier de la gestion de votre réseau.
              </p>
              <Link
                to="/offres"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all hover:-translate-y-0.5"
              >
                Découvrez nos offres
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right - Illustration */}
            <div className="flex justify-center lg:justify-end">
              <img 
                src={telecomIllustration} 
                alt="Solutions de télécommunications T-Link" 
                className="w-full max-w-lg animate-fade-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section - Blue background */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-white/0 via-white/30 to-white/0" />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
              Une Expertise Technique Inégalée
            </h2>
            <p className="text-primary-foreground/90 text-lg leading-relaxed mb-8">
              L'expertise technique est dans l'ADN de T-linK depuis sa création. Nous avons compris très tôt que la qualité 
              de l'expérience de connexion allait être la clé de notre développement. Les équipes techniques se sont donc 
              investies au fil des années pour offrir des technologies innovantes en constante évolution.
            </p>
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-medium hover:bg-white/90 transition-all hover:-translate-y-0.5"
            >
              Notre Audit Technique
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Offers Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Des Offres Personnalisables et Sur Mesure
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              T-linK propose à travers son catalogue un ensemble d'offres assemblables entre elles, 
              conçues avec et pour nos clients. Elles répondent aux exigences de qualité de service 
              et de robustesse requises par votre activité.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Nos Domaines d'Expertise
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Des solutions complètes pour répondre à tous vos besoins en télécommunications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Phone,
                title: "Téléphonie",
                description: "VoIP, téléphonie hébergée et solutions unifiées pour une communication professionnelle",
                href: "/offres/telephonie",
              },
              {
                icon: Globe,
                title: "Internet",
                description: "xDSL, Fibre optique et VPN sécurisé pour une connectivité optimale",
                href: "/offres/internet",
              },
              {
                icon: Shield,
                title: "Sécurité",
                description: "Protection avancée de vos communications et données sensibles",
                href: "/offres/equipements/securite",
              },
              {
                icon: Headphones,
                title: "Support",
                description: "Accompagnement technique dédié disponible 24/7",
                href: "/support",
              },
            ].map((service, index) => (
              <Link
                key={service.title}
                to={service.href}
                className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-3xl p-12 lg:p-16 border border-border text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-2xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
                Besoin d'un Audit de vos Solutions Télécom ?
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full" />
              <p className="text-muted-foreground mb-10 max-w-2xl mx-auto text-lg">
                Nos experts analysent vos besoins et vous proposent les solutions les plus adaptées à votre activité.
              </p>
              <Link
                to="/audit"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-5 rounded-xl font-medium hover:bg-primary/90 transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/25"
              >
                Demander un audit gratuit
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
