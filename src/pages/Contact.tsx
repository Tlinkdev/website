import React from "react";
import { Layout } from "@/components/layout/Layout";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Clock
} from "lucide-react";

export function Contact() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[50vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40 z-[1]" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
            <span className="text-white/90 text-[14px] font-semibold tracking-wide">ASSISTANCE & CONSEIL</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
            Contactez-<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">nous</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-medium leading-relaxed">
            Une question ? Un projet ? Nos experts sont à votre disposition pour vous accompagner dans votre transformation numérique.
          </p>
        </div>
      </section>

      {/* Main Content: Form + Contact Info */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-display font-black text-[#0F172A] mb-8">
                  Nos coordonnées
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <Phone className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-lg">Téléphone</h4>
                      <p className="text-slate-500">01 800 900 00</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                        <Clock className="h-3 w-3" />
                        <span>Lun - Ven : 9h - 18h</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <Mail className="h-6 w-6 text-[#2563EB]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-lg">Email</h4>
                      <p className="text-slate-500">contact@tlink.fr</p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <MapPin className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-lg">Localisation</h4>
                      <p className="text-slate-500">Paris, France</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <p className="text-slate-600 italic font-medium">
                  "Nous nous engageons à vous répondre sous 24 heures ouvrées pour toute demande d'accompagnement."
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 p-8 md:p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Nom Complet</label>
                  <input 
                    type="text" 
                    placeholder="Votre nom"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="votre@email.fr"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Sujet</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all appearance-none">
                    <option>Projet Téléphonie</option>
                    <option>Offre Internet</option>
                    <option>Support Technique</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Comment pouvons-nous vous aider ?"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 ring-[#2DD4BF]/20 focus:border-[#2DD4BF] transition-all resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-[#0F172A] text-white py-5 rounded-xl font-black hover:bg-[#1E293B] transition-all flex items-center justify-center gap-3 group">
                  Envoyer le message
                  <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
