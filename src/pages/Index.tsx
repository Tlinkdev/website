import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Globe, Shield, Headphones, Wifi, Cloud, Monitor, Smartphone } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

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

      {/* Solutions Section - Modern interpretation */}
      <section className="py-24 bg-surface-subtle relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Visual representation */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Monitor, label: "VoIP", delay: "0s" },
                  { icon: Globe, label: "Internet", delay: "0.1s" },
                  { icon: Cloud, label: "Cloud", delay: "0.2s" },
                  { icon: Shield, label: "Sécurité", delay: "0.3s" },
                  { icon: Wifi, label: "WiFi", delay: "0.4s" },
                  { icon: Smartphone, label: "Mobile", delay: "0.5s" },
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="group bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 animate-fade-in text-center"
                    style={{ animationDelay: item.delay }}
                  >
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Nos Solutions de Télécommunications
              </h2>
              <div className="w-20 h-1 bg-primary mb-8 rounded-full" />
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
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
