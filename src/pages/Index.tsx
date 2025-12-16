import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Globe, Shield, Headphones } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-foreground/50" />
        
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

      {/* Services Overview */}
      <section className="py-20 bg-surface-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            Nos domaines d'expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Phone,
                title: "Téléphonie",
                description: "VoIP, téléphonie hébergée et solutions unifiées",
                href: "/offres/telephonie",
              },
              {
                icon: Globe,
                title: "Internet",
                description: "xDSL, Fibre optique et VPN sécurisé",
                href: "/offres/internet",
              },
              {
                icon: Shield,
                title: "Sécurité",
                description: "Protection de vos communications et données",
                href: "/offres/equipements/securite",
              },
              {
                icon: Headphones,
                title: "Support",
                description: "Accompagnement technique dédié 24/7",
                href: "/support",
              },
            ].map((service) => (
              <Link
                key={service.title}
                to={service.href}
                className="group bg-card p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border text-center">
            <h2 className="text-3xl font-display font-bold mb-4">
              Besoin d'un audit de vos solutions télécom ?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nos experts analysent vos besoins et vous proposent les solutions les plus adaptées à votre activité.
            </p>
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Demander un audit gratuit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
