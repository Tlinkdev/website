import React from 'react';
import { Layout } from "@/components/layout/Layout";
import { CheckCircle2, Target, BarChart3, Search, FileText, ClipboardList } from 'lucide-react';

const Audit = () => {
  const sections = [
    {
      title: "IDENTIFIER LES OBJECTIFS",
      content: "L'audit permet de poser les bases d'un besoin clairement identifié et d'objectif réalistes et ambitieux. Comme toute entreprise vous disposez d'une organisation, d'un budget, de règles et de contraintes, le premier pas sera d'identifier ensemble les objectifs que vous souhaitez atteindre mais aussi les résultats que vous attendez. Un Audit a pour objectif d'apporter du confort de travail, une amélioration des performances, une vue d'ensemble limpide de vos outils de communication et une réduction tarifaire.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-1-1766502348496.jpg",
      icon: <Target className="h-8 w-8 text-primary" />,
    },
    {
      title: "IDENTIFIER LES RUBRIQUES ET CRITERES STRATEGIQUES",
      content: "Il n'est pas évident de déterminer si la solution de téléphonie mise en œuvre au sein de votre organisation est la plus adaptée à vos besoins. Il est donc essentiel de fixer dans un premier temps les différentes rubriques sur lesquelles intervenir et orienter le processus d'audition selon des critères stratégiques qui correspondent à vos doléances.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-2-1766502348491.jpg",
      icon: <ClipboardList className="h-8 w-8 text-primary" />,
    },
    {
      title: "AUDITER",
      content: "Auditer sa situation télécom est une des premières étapes de la réalisation d'un projet. L'audit passe par plusieurs postes de revue avec les équipements, la partie opérateur télécom, la partie internet ou encore même le réseau et les différents usages nécessaires dans votre structure. Votre chargé de projet vous accompagnera dans l'évaluation de vos équipements téléphoniques et ainsi aura les clefs pour vous orienter au mieux.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-3-1766502348507.jpg",
      icon: <Search className="h-8 w-8 text-primary" />,
    },
    {
      title: "ANALYSER",
      content: "Après avoir établi un diagnostic complet de vos besoins, une analyse des coûts et exigences liés à votre téléphonie professionnelle est faite. Ceci vous permettra de comparer les offres du marché qui correspondent le mieux à vos attentes.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-4-1766502348495.jpg",
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
    },
    {
      title: "COMMUNIQUER ET TIRER LES RESULTATS",
      content: "Un rapport sur l'état des lieux de votre structure sera établi vous aurez alors une visibilité sur l'état général des équipements, de la répartition des coûts de votre téléphonie d'entreprise et sur vos différents états d'usages",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-5-1766502348495.jpg",
      icon: <FileText className="h-8 w-8 text-primary" />,
    },
    {
      title: "PROPOSER UN PLAN D'ACTION",
      content: "Un plan d'action détaillé sera mis en œuvre avec différents axes d'améliorations contextuels, organisationnels et de développement. L'ensemble des résultats déterminera les objectifs financiers, technologiques et de mise en place de politiques télécoms au sein de l'entreprise. Ces objectifs seront suivis via des indicateurs clés identifiés et mesurés. Pour assurer la continuité des actions identifiées pendant l'audit, la mise en place d'une plateforme logicielle s'avèrera nécessaire. Un suivi simple et à la carte tout au long de votre projet d'Audit pour arriver à l'optimisation de votre structure.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-6-1766502348492.jpg",
      icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-teal-400/20 opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              AUDIT
            </h1>
            <p className="text-xl text-blue-100/90 leading-relaxed">
              Un outil fait pour améliorer votre quotidien. Un état des lieux limpide de votre situation dans le but de réussir à dégager des objectifs simples, réalistes et ambitieux.
            </p>
          </div>
        </div>
      </section>

      {/* Intro Description */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-lg text-slate-700 leading-relaxed space-y-6">
            <p>
              L'audit permet aussi de comprendre l'environnement légal, technique et sociologique de l'usage des télécommunications dans lequel évolue l'entreprise.
            </p>
            <p>
              La téléphonie professionnelle peut parfois manquer de transparence et paraître opaque pour une personne non initiée. Les notions utilisées sont particulièrement techniques, nombreux sont les acteurs intervenant sur le réseau téléphonique et les offres existantes sur le marché sont multiples.
            </p>
          </div>
        </div>
      </section>

      {/* Audit Sections */}
      {sections.map((section, index) => (
        <section 
          key={index} 
          className={`py-20 ${index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
        >
          <div className="container mx-auto px-4">
            <div className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image Column */}
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-2xl blur-xl group-hover:opacity-100 transition duration-500 opacity-0" />
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="relative w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>

              {/* Content Column */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                    {section.title}
                  </h2>
                </div>
                <div className="prose prose-slate prose-lg max-w-none">
                  <p className="text-slate-600 leading-relaxed">
                    {section.content}
                  </p>
                </div>
                
                {/* Step Indicator (optional) */}
                <div className="mt-8 flex items-center gap-2">
                  <span className="text-sm font-bold text-primary uppercase tracking-wider">Étape {index + 1}</span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Final CTA or Quote */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Optimisez votre structure dès aujourd'hui
          </h3>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Un suivi simple et à la carte tout au long de votre projet d'Audit pour arriver à l'optimisation de votre structure.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg"
          >
            Demander un audit gratuit
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Audit;
