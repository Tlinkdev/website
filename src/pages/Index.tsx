import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Globe, Shield, Headphones } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 animate-slide-up">
              Votre partenaire télécom B2B
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Solutions de téléphonie, internet et équipements professionnels adaptées aux besoins de votre entreprise.
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary-foreground/90 transition-colors"
              >
                Contactez-nous
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/offres"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors"
              >
                Découvrir nos offres
              </Link>
            </div>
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
