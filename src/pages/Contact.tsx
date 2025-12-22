import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  Headphones, 
  Settings, 
  CreditCard, 
  Users2, 
  Mail, 
  Phone, 
  ArrowRight, 
  Send, 
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
    Sparkles,
    MapPin,
    LifeBuoy,
    Zap
  } from "lucide-react";

export function Contact() {
  return (
    <Layout>
      {/* 1️⃣ Hero Section (STRICT REUSE) */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[70vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop" 
            alt="Corporate Support Specialist" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/45 z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2DD4BF]/25 via-transparent to-transparent z-[1]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 animate-in fade-in duration-700">
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_10px_rgba(45,212,191,0.8)]"></span>
              <span className="text-white font-semibold text-xs tracking-widest uppercase">Expertise & Accompagnement</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-display font-black text-white mb-6 leading-[1.1]">
              Contactez <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#3B82F6]">
                nous
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium">
              Nos conseillers sont à votre écoute pour vous accompagner dans vos projets et assurer la continuité de vos services numériques.
            </p>
            <div className="mt-10 flex flex-wrap gap-6">
               <a href="#form" className="inline-flex items-center gap-3 bg-[#2DD4BF] text-[#0F172A] px-10 py-5 rounded-2xl font-black hover:scale-105 transition-all shadow-2xl shadow-[#2DD4BF]/20 active:scale-95">
                Parler à un conseiller
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2️⃣ Section – Solliciter votre service client en direct */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="text-[#2DD4BF] font-black text-sm tracking-[0.3em] uppercase">Support & Clientèle</div>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-[#0F172A] leading-tight">
                  Un service client <br />
                  <span className="text-[#2563EB] italic">en prise directe</span>
                </h2>
              </div>
              
              <p className="text-xl text-slate-600 font-medium leading-relaxed italic border-l-4 border-[#2DD4BF] pl-8">
                Plus qu'un simple support, nous sommes votre partenaire quotidien pour une infrastructure télécom sans faille.
              </p>

              <div className="grid gap-8">
                {[
                  { title: "Assistance Technique", desc: "Une expertise réactive pour résoudre vos problématiques réseaux et matérielles en un temps record.", icon: <LifeBuoy className="text-[#2DD4BF]" /> },
                  { title: "Gestion Administrative", desc: "Un accompagnement fluide pour votre facturation et la gestion de vos abonnements sans complexité.", icon: <CreditCard className="text-[#2563EB]" /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 p-10 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:border-[#2DD4BF]/30 group">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-xl mb-2">{item.title}</h4>
                      <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[4rem] overflow-hidden shadow-2xl aspect-square relative group">
                <img 
                  src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=2071&auto=format&fit=crop" 
                  alt="Customer Support Team" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
                   <p className="text-white font-black italic text-lg text-center">Disponibilité, Expertise & Proximité</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#2DD4BF]/10 blur-3xl rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#2563EB]/10 blur-3xl rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Section – Besoin de conseils ? Une question ? Un projet ? */}
      <section className="py-32 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#2DD4BF] blur-[150px] rounded-full" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#2563EB] blur-[150px] rounded-full" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-[#2DD4BF] font-black text-xs tracking-widest uppercase border border-white/10">
              <Sparkles className="h-4 w-4" /> Consultation Offerte
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              Donnez vie à vos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#3B82F6]">projets numériques</span>
            </h2>
            <p className="text-xl text-white/60 font-medium italic leading-relaxed">
              Que vous soyez une PME en croissance ou un grand compte, nous construisons avec vous les solutions sur mesure qui feront la différence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { title: "Écoute Active", desc: "Nous analysons vos besoins réels pour ne proposer que l'essentiel.", icon: <Users2 className="text-[#2DD4BF]" /> },
              { title: "Conseils Experts", desc: "Bénéficiez de l'expertise de nos architectes réseaux.", icon: <Settings className="text-[#2563EB]" /> },
              { title: "Solutions Agiles", desc: "Des architectures flexibles qui évoluent avec votre business.", icon: <Zap className="text-[#2DD4BF]" /> }
            ].map((box, i) => (
              <div key={i} className="p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left group">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {box.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{box.title}</h4>
                <p className="text-white/40 italic font-medium leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ Section – Formulaire de contact */}
      <section id="form" className="py-32 bg-slate-50 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
            
            {/* Form Info Side */}
            <div className="lg:w-1/3 bg-[#0F172A] p-12 md:p-16 text-white flex flex-col justify-between relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#2DD4BF]/20 blur-3xl rounded-full" />
               <div className="space-y-12 relative z-10">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-black italic">Parlons de <br /><span className="text-[#2DD4BF]">votre projet</span></h3>
                    <p className="text-white/40 font-medium italic">Remplissez ce formulaire et l'un de nos experts vous recontactera sous 24h ouvrées.</p>
                  </div>
                  
                  <div className="space-y-8">
                     <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                           <Clock className="h-4 w-4 text-[#2DD4BF]" />
                        </div>
                        <p className="text-sm font-bold italic">Réponse en &lt; 24h</p>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                           <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                        </div>
                        <p className="text-sm font-bold italic">Données sécurisées</p>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                           <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" />
                        </div>
                        <p className="text-sm font-bold italic">Conseil sans engagement</p>
                     </div>
                  </div>
               </div>
               
               <div className="mt-20">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4">Architecte Réseau Opérateur</p>
                  <div className="flex gap-4">
                    <div className="w-12 h-1 bg-[#2DD4BF] rounded-full" />
                    <div className="w-6 h-1 bg-[#2563EB] rounded-full" />
                  </div>
               </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-2/3 p-12 md:p-20">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Nom / Entreprise</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Jean Dupont / T-Link Industries"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Email Professionnel</label>
                    <input 
                      type="email" 
                      placeholder="jean.dupont@entreprise.fr"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Téléphone</label>
                    <input 
                      type="tel" 
                      placeholder="01 23 45 67 89"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Sujet</label>
                    <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all font-medium appearance-none">
                      <option>Projet de téléphonie</option>
                      <option>Offre Internet / Fibre</option>
                      <option>Audit de sécurité</option>
                      <option>Support Technique</option>
                      <option>Autre demande</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Votre Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Décrivez-nous brièvement votre besoin..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-6 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all font-medium resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-[#0F172A] text-white px-10 py-6 rounded-2xl font-black hover:bg-[#1E293B] transition-all shadow-xl flex items-center justify-center gap-4 group">
                  Contacter un conseiller
                  <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Section – Autres moyens de contact */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[3rem] bg-slate-50 border border-slate-100 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto shadow-sm">
                 <Headphones className="text-[#2DD4BF]" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Service Client</p>
                <p className="text-xl font-black text-[#0F172A]">01 800 900 00</p>
                <p className="text-sm font-medium text-slate-500 italic mt-2">Lun - Ven : 9h - 18h</p>
              </div>
            </div>

            <div className="p-10 rounded-[3rem] bg-[#2563EB] text-white text-center space-y-6 shadow-xl shadow-[#2563EB]/20">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto border border-white/20">
                 <Users2 className="text-white" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/60 mb-2">Conseiller Commercial</p>
                <p className="text-xl font-black">commercial@tlink.fr</p>
                <p className="text-sm font-medium text-white/60 italic mt-2">Réponse sous 4h</p>
              </div>
            </div>

            <div className="p-10 rounded-[3rem] bg-slate-50 border border-slate-100 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto shadow-sm">
                 <MapPin className="text-[#2DD4BF]" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Siège Social</p>
                <p className="text-xl font-black text-[#0F172A]">Paris, France</p>
                <p className="text-sm font-medium text-slate-500 italic mt-2">Rdv sur demande</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Final Call to Action */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="relative rounded-[4rem] overflow-hidden bg-[#0F172A] group">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1557426272-fc719f4eb9b8?q=80&w=2070&auto=format&fit=crop" 
                alt="Business Partnership" 
                className="w-full h-full object-cover opacity-20 scale-105 group-hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#0F172A]/90 to-transparent" />
            </div>

            <div className="relative z-10 p-12 md:p-24 lg:p-32 text-center flex flex-col items-center">
                <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-10 leading-[1.1] max-w-4xl">
                  Nos conseillers sont <span className="text-[#2DD4BF]">à votre écoute</span> pour vous accompagner
                </h2>
                <p className="text-xl text-white/70 italic leading-relaxed mb-12 max-w-2xl">
                  Prenez de l'avance sur vos besoins technologiques. Nos équipes sont prêtes à transformer vos défis en opportunités de croissance.
                </p>
                <div className="flex flex-wrap justify-center gap-10">
                  <a href="#form" className="bg-[#2DD4BF] text-[#0F172A] px-12 py-6 rounded-2xl font-black hover:scale-105 transition-all shadow-2xl shadow-[#2DD4BF]/20 active:scale-95">
                    Nous contacter
                  </a>
                  <div className="flex items-center gap-5 text-left">
                    <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center">
                      <ShieldCheck className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Architecte Réseau</p>
                       <p className="text-white font-bold italic">Solutions Certifiées</p>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
