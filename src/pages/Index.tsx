import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import telecomIllustration from "@/assets/telecom-illustration.png";
import internetEvolution from "@/assets/internet-evolution.png";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { PartnersCarousel } from "@/components/home/PartnersCarousel";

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

      {/* Services Grid */}
      <ServicesGrid />

      {/* Internet Evolution Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Illustration */}
            <div className="flex justify-center">
              <img 
                src={internetEvolution} 
                alt="Évolution des usages d'internet - T-Link connecté au monde" 
                className="w-full max-w-md"
              />
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                L'Évolution des Usages d'Internet
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                La connexion internet en entreprise est devenue vitale, tous les flux transitent par ce lien, 
                téléphonie, messagerie, raccordement des agences distantes, travail sur le net en mode cloud 
                et flux de dématérialisation. Une entreprise ne peut plus se passer d'une connexion.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Cette connexion devient un véritable cordon ombilical qui la relie au reste du monde. 
                <span className="text-primary font-medium"> Le choix du partenaire qui va raccorder votre entreprise devient essentiel.</span>
              </p>
              <Link
                to="/offres/internet"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all hover:-translate-y-0.5 uppercase tracking-wider text-sm"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Carousel */}
      <PartnersCarousel />

      {/* Gestion Unique Section - Dark background */}
      <section className="py-20 bg-[hsl(210,40%,20%)]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-display font-semibold italic text-white mb-6 leading-tight">
              POUR UN ACCUEIL QUI VOUS RESSEMBLE, VOTRE GESTION DOIT ÊTRE UNIQUE
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-3xl">
              Nous entendons souvent parler de la manière dont est géré votre dossier télécom. Pour une meilleure gestion 
              il est nécessaire de vous mettre à disposition des outils collaboratifs qui nous donnerons les clefs pour répondre 
              de la meilleure manière à vos demandes. Un espace personnel qui vous donne accès à vos services digitalisés 
              ainsi qu'un accueil professionnel personnalisable.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/solutions/studio"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 rounded font-medium hover:bg-primary/90 transition-all uppercase tracking-wider text-sm"
              >
                Studio
              </Link>
              <Link
                to="/solutions/supervision"
                className="inline-flex items-center justify-center border border-white/40 text-white px-8 py-3 rounded font-medium hover:bg-white/10 transition-all uppercase tracking-wider text-sm"
              >
                Supervision
              </Link>
            </div>
          </div>
        </div>
      </section>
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
