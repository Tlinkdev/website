import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20">
      {/* Background Image with Parallax-like overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ 
          backgroundImage: `url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/hero-bg-Df626vlE-10.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Advanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-primary/20" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-pulse delay-700" />

      <div className="container relative z-10 pt-32 lg:pt-40">
        <div className="max-w-5xl mx-auto text-center lg:text-left">
          {/* Innovation Badge */}
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-5 py-2 mb-10 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-foreground/80 text-sm font-medium tracking-wider uppercase">
              Innovation & Infrastructure Network B2B
            </span>
          </div>

          {/* Dynamic Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-foreground mb-8 leading-[1.05] tracking-tighter animate-slide-up">
            Architecturer le
            <span className="block text-glow text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-shimmer bg-[length:200%_auto]">
              Futur du Réseau
            </span>
          </h1>

          {/* Subheadline with improved typography */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-slide-up delay-100">
            Expertise en solutions VoIP, Fibre optique et Cloud hybride. Nous concevons des infrastructures réseau résilientes, sécurisées et prêtes pour l'échelle mondiale.
          </p>

          {/* Tech-driven CTA Section */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-20 animate-slide-up delay-200">
            <a 
              href="/offres" 
              className="group relative inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]"
            >
              Explorer nos Offres
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="/contact" 
              className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md text-foreground border border-white/10 px-10 py-5 rounded-2xl font-bold hover:bg-white/10 transition-all hover:scale-105"
            >
              Audit Réseau Gratuit
            </a>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-white/5 animate-fade-in delay-300">
            <div className="flex items-center gap-4 group">
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">Sécurité Native</div>
                <div className="text-sm text-muted-foreground">Chiffrement de bout en bout</div>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                <Zap className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">99.99% Uptime</div>
                <div className="text-sm text-muted-foreground">Haute disponibilité garantie</div>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-3 rounded-xl bg-white/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-all">
                <Globe className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">Cloud Ready</div>
                <div className="text-sm text-muted-foreground">Déploiement multi-région</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave/Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
