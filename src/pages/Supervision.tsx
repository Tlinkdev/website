import React from 'react';
import { Layout } from "@/components/layout/Layout";
import { Shield, Activity, BarChart3, Settings, Smartphone, Globe, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from 'react-router-dom';

export default function Supervision() {
  const features = [
    {
      title: "La Flotte Mobile",
      description: "Gestion complète du cycle de vie des utilisateurs : activation SIM, suspension de lignes, renouvellement d'offres. Accès libre et autonome à votre parc mobile.",
      icon: <Smartphone className="h-6 w-6 text-blue-500" />,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/EXTRANET-3-1766584403011.jpg?width=600&height=400&resize=contain"
    },
    {
      title: "Le Fixe et Internet",
      description: "Interface dédiée à la téléphonie hébergée. Surveillance en temps réel, alertes de changement d'état et de saturation des liens pour une performance optimale.",
      icon: <Globe className="h-6 w-6 text-blue-500" />,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/EXTRANET-2-1766584402999.jpg?width=600&height=400&resize=contain"
    }
  ];

  const monitoringServices = [
    {
      title: "Suivi de performance",
      details: [
        "Statut de connexion en temps réel",
        "Statut des services internet/téléphonie",
        "Débit consommé et bande passante",
        "Contrôle et visualisation des connexions"
      ]
    },
    {
      title: "Gestion des incidents",
      details: [
        "Gestion et suivi des tickets d'incidents",
        "Information automatique des résolutions",
        "Suivi de l'avancement en temps réel",
        "Application mobile dédiée (bientôt disponible)"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0f172a]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Extranet & Supervision</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Espace de Gestion <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  Personnel & Intuitif
                </span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                Mieux vous connaître pour mieux vous gérer. Accédez à une plateforme de surveillance réseau ultra-performante pour un contrôle total de votre infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact?subject=Demande%20accès%20Extranet"
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center gap-2"
                >
                  Accéder à mon espace
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-blue-500/20 rounded-[2.5rem] blur-3xl"></div>
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/EXTRANET-1-1766584403004.jpg?width=1000&height=800&resize=contain"
                alt="Interface Extranet T-Link"
                className="relative rounded-2xl shadow-2xl border border-white/10 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Park Management Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[#0f172a] mb-6">
              Gestion de votre parc en toute autonomie
            </h2>
            <p className="text-lg text-slate-600">
              Une interface unique pour piloter l'ensemble de vos ressources télécoms, mobiles et internet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {features.map((feature, idx) => (
              <div key={idx} className="group bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-blue-500/30 hover:shadow-xl transition-all duration-300">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">{feature.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {feature.description}
                </p>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src={feature.image} alt={feature.title} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monitoring & Services */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#0f172a] mb-8">
                Suivi des services & Performance
              </h2>
              <div className="space-y-8">
                {monitoringServices.map((service, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold text-[#0f172a] mb-4 flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
                      {service.title}
                    </h3>
                    <ul className="space-y-3">
                      {service.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-3 text-slate-600">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-blue-600 rounded-3xl p-10 text-white relative z-10">
                <BarChart3 className="h-12 w-12 mb-6 text-blue-200" />
                <h3 className="text-3xl font-bold mb-6 tracking-tight">Espace Client Intuitif</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-xl mb-2">Facturation & Consommation</h4>
                    <p className="text-blue-100">Gérez vos informations personnelles, suivez votre compte en temps réel et accédez à des factures claires et détaillées.</p>
                  </div>
                  <div className="pt-6 border-t border-blue-500">
                    <h4 className="font-bold text-xl mb-2">Sécurité & Contrôle</h4>
                    <p className="text-blue-100">Espaces totalement indépendants garantissant une sécurité totale. Solution automatisée, modulable et personnalisable.</p>
                  </div>
                </div>
                <div className="mt-10 p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                  <p className="italic text-blue-50 text-sm">
                    "Notre solution permet de faire fonctionner un service de gestion en toute sécurité et d'accueillir simplement de nouveaux services à l'avenir."
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-blue-100 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <Settings className="h-12 w-12 mx-auto mb-6 text-blue-200 animate-spin-slow" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à optimiser la gestion de votre réseau ?</h2>
              <p className="text-blue-100 text-lg mb-10">
                Découvrez comment notre outil de supervision peut transformer le pilotage de vos télécoms.
              </p>
              <Link
                to="/contact?subject=Démo%20Supervision"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl"
              >
                Demander une démo gratuite
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
