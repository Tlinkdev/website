import React from 'react';
import { Layout } from "@/components/layout/Layout";
import { CheckCircle2, Target, BarChart3, Search, FileText, ClipboardList, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Audit = () => {
  const sections = [
    {
      title: "IDENTIFIER LES OBJECTIFS",
      content: "L'audit permet de poser les bases d'un besoin clairement identifié et d'objectif réalistes et ambitieux. Comme toute entreprise vous disposez d'une organisation, d'un budget, de règles et de contraintes, le premier pas sera d'identifier ensemble les objectifs que vous souhaitez atteindre mais aussi les résultats que vous attendez. Un Audit a pour objectif d'apporter du confort de travail, une amélioration des performances, une vue d'ensemble limpide de vos outils de communication et une réduction tarifaire.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-1-1766502348496.jpg",
      icon: <Target className="h-6 w-6" />,
      color: "blue"
    },
    {
      title: "IDENTIFIER LES RUBRIQUES ET CRITERES STRATEGIQUES",
      content: "Il n'est pas évident de déterminer si la solution de téléphonie mise en œuvre au sein de votre organisation est la plus adaptée à vos besoins. Il est donc essentiel de fixer dans un premier temps les différentes rubriques sur lesquelles intervenir et orienter le processus d'audition selon des critères stratégiques qui correspondent à vos doléances.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-2-1766502348491.jpg",
      icon: <ClipboardList className="h-6 w-6" />,
      color: "indigo"
    },
    {
      title: "AUDITER",
      content: "Auditer sa situation télécom est une des premières étapes de la réalisation d'un projet. L'audit passe par plusieurs postes de revue avec les équipements, la partie opérateur télécom, la partie internet ou encore même le réseau et les différents usages nécessaires dans votre structure. Votre chargé de projet vous accompagnera dans l'évaluation de vos équipements téléphoniques et ainsi aura les clefs pour vous orienter au mieux.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-3-1766502348507.jpg",
      icon: <Search className="h-6 w-6" />,
      color: "sky"
    },
    {
      title: "ANALYSER",
      content: "Après avoir établi un diagnostic complet de vos besoins, une analyse des coûts et exigences liés à votre téléphonie professionnelle est faite. Ceci vous permettra de comparer les offres du marché qui correspondent le mieux à vos attentes.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-4-1766502348495.jpg",
      icon: <BarChart3 className="h-6 w-6" />,
      color: "emerald"
    },
    {
      title: "COMMUNIQUER ET TIRER LES RESULTATS",
      content: "Un rapport sur l'état des lieux de votre structure sera établi vous aurez alors une visibilité sur l'état général des équipements, de la répartition des coûts de votre téléphonie d'entreprise et sur vos différents états d'usages",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-5-1766502348495.jpg",
      icon: <FileText className="h-6 w-6" />,
      color: "violet"
    },
    {
      title: "PROPOSER UN PLAN D'ACTION",
      content: "Un plan d'action détaillé sera mis en œuvre avec différents axes d'améliorations contextuels, organisationnels et de développement. L'ensemble des résultats déterminera les objectifs financiers, technologiques et de mise en place de politiques télécoms au sein de l'entreprise. Ces objectifs seront suivis via des indicateurs clés identifiés et mesurés. Pour assurer la continuité des actions identifiées pendant l'audit, la mise en place d'une plateforme logicielle s'avèrera nécessaire. Un suivi simple et à la carte tout au long de votre projet d'Audit pour arriver à l'optimisation de votre structure.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-6-1766502348492.jpg",
      icon: <CheckCircle2 className="h-6 w-6" />,
      color: "primary"
    },
  ];

  return (
    <Layout>
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/AUDIT-3-1766502348507.jpg" 
            alt="Audit Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-md">
              <Search className="h-4 w-4" />
              <span>Expertise & Diagnostic</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Audit & <span className="text-primary">Optimisation</span> Télécom
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-8 leading-relaxed max-w-3xl">
              Un outil fait pour améliorer votre quotidien. Un état des lieux limpide de votre situation dans le but de réussir à dégager des objectifs simples, réalistes et ambitieux.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="rounded-full px-8">
                <Link to="/contact">Démarrer mon audit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Description */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                Comprendre votre <span className="text-primary">environnement</span>
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  L'audit permet aussi de comprendre l'environnement légal, technique et sociologique de l'usage des télécommunications dans lequel évolue l'entreprise.
                </p>
                <p>
                  La téléphonie professionnelle peut parfois manquer de transparence et paraître opaque pour une personne non initiée. Les notions utilisées sont particulièrement techniques, nombreux sont les acteurs intervenant sur le réseau téléphonique et les offres existantes sur le marché sont multiples.
                </p>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
               <blockquote className="relative z-10 italic text-xl text-slate-700">
                 "Un Audit a pour objectif d'apporter du confort de travail, une amélioration des performances, une vue d'ensemble limpide de vos outils de communication et une réduction tarifaire."
               </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Journey (Steps) */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Notre Processus d'Accompagnement</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Nous vous accompagnons à chaque étape pour transformer votre infrastructure télécom.
          </p>
        </div>

        <div className="container mx-auto px-4 space-y-24">
          {sections.map((section, index) => (
            <div 
              key={index} 
              className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] blur-2xl opacity-50" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 flex items-center justify-center w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg text-slate-900 font-bold text-xl">
                    {index + 1}
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="inline-flex p-3 rounded-2xl bg-white shadow-sm border border-slate-100 text-primary">
                  {section.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  {section.title}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {section.content}
                </p>
                <div className="pt-4">
                   <div className="h-1 w-20 bg-primary rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/10" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -mr-48 -mt-48" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Optimisez votre structure dès aujourd'hui
              </h2>
              <p className="text-xl text-slate-300 mb-12">
                Un suivi simple et à la carte tout au long de votre projet d'Audit pour arriver à l'optimisation de votre structure.
              </p>
              <Button size="lg" variant="default" asChild className="rounded-full px-10 py-7 text-lg shadow-xl hover:shadow-primary/20">
                <Link to="/contact" className="flex items-center gap-2">
                  Demander mon audit gratuit <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Audit;
