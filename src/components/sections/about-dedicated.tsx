import React from 'react';
import { Building2, CircleCheck, ArrowRight, Network, Shield, Globe } from 'lucide-react';

const AboutDedicated = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradient background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Content */}
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              <Building2 className="h-4 w-4" />
              À propos de T-Link
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Un Opérateur Dédié au <span className="text-primary">Monde Professionnel</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Opérateur télécom, T-linK est présent sur le segment de la communication et de la transition vers l'Internet Protocole. 
              Nous nous plaçons dans une démarche d'innovation continue pour offrir un réseau capable d'absorber la hausse spectaculaire 
              des usages internet et vous accompagner dans votre transformation digitale.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 group">
                <CircleCheck className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Infrastructure réseau propriétaire</span>
              </div>
              <div className="flex items-center gap-3 group">
                <CircleCheck className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Solutions sur mesure pour chaque métier</span>
              </div>
              <div className="flex items-center gap-3 group">
                <CircleCheck className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Interlocuteur unique pour tous vos besoins</span>
              </div>
            </div>
            
            <a 
              href="/a-propos" 
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group"
            >
              En savoir plus
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right Column: Floating Cards Display */}
          <div className="relative">
            {/* Background Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl opacity-30 pointer-events-none" />
            
            <div className="relative bg-card rounded-3xl p-8 shadow-2xl border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Infrastructure Card */}
                <div className="text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors duration-300">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Network className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2 text-lg">Infrastructure</h3>
                  <p className="text-sm text-muted-foreground leading-snug">Réseau propriétaire haute performance</p>
                </div>

                {/* Security Card */}
                <div className="text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors duration-300">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2 text-lg">Sécurité</h3>
                  <p className="text-sm text-muted-foreground leading-snug">Protection et confidentialité garanties</p>
                </div>

                {/* Coverage Card */}
                <div className="text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors duration-300 md:col-span-2 lg:col-span-1">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2 text-lg">Couverture</h3>
                  <p className="text-sm text-muted-foreground leading-snug">Présence nationale et internationale</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDedicated;
