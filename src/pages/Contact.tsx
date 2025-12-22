import React from "react";
import { Layout } from "@/components/layout/Layout";
import { 
  Mail, 
  Phone, 
  Send, 
  MapPin,
  Clock
} from "lucide-react";

export function Contact() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[50vh] flex items-center -mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/images-FIBRE-DEDIEE-1766163893091.jpg?width=8000&height=8000&resize=contain" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/85 to-[#2563EB]/40 z-[1]" />
        
        {/* Radial Glow Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2DD4BF]/20 via-transparent to-transparent z-[1]" />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-[2]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-in fade-in duration-700">
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="text-white/90 text-[14px] font-semibold tracking-wide">ASSISTANCE & PROJETS</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white mb-6 leading-tight">
              Contactez-nous <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
                À votre écoute
              </span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
              Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos projets numériques.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0F172A] mb-1">Téléphone</h3>
                      <p className="text-slate-600">01 800 900 00</p>
                      <p className="text-xs text-slate-400 mt-1">Lun - Ven : 9h - 18h</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#3B82F6]/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-[#3B82F6]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0F172A] mb-1">Email</h3>
                      <p className="text-slate-600">contact@tlink.fr</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0F172A] mb-1">Adresse</h3>
                      <p className="text-slate-600">Paris, France</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0F172A] p-8 rounded-3xl text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-5 w-5 text-[#2DD4BF]" />
                  <h3 className="font-bold">Expertise Réactive</h3>
                </div>
                <p className="text-white/60 text-sm italic">
                  Nous nous engageons à vous répondre sous 24h ouvrées pour toute demande de renseignement ou devis.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#2DD4BF] to-[#2563EB]" />
                
                <div className="mb-10">
                  <h2 className="text-3xl font-display font-bold text-[#0F172A] mb-2">Envoyez-nous un message</h2>
                  <p className="text-slate-500">Remplissez le formulaire ci-dessous et nos experts reviendront vers vous.</p>
                </div>

                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Nom et Prénom <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="Jean Dupont"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Entreprise <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="Votre société"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Fonction <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="Directeur IT, Gérant..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Secteur d'activité <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="Informatique, Santé..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Email professionnel <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="jean.dupont@entreprise.fr"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">
                        Numéro de téléphone <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="tel" 
                        required
                        placeholder="06 00 00 00 00"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Objet de votre demande <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Audit réseau, Devis installation..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea 
                      rows={5}
                      required
                      placeholder="Dites-nous en plus sur votre projet..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 ring-[#2DD4BF]/10 focus:border-[#2DD4BF] transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <p className="text-xs text-slate-400 max-w-xs">
                      En validant ce formulaire, vous acceptez notre politique de confidentialité.
                    </p>
                    <button className="group relative bg-[#0F172A] text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#1E293B] transition-all overflow-hidden">
                      <span className="relative z-10 flex items-center gap-2">
                        Envoyer ma demande
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2DD4BF] to-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
