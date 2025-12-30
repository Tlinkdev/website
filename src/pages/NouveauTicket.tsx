import React, { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { supabase } from "@/lib/supabase";
import { 
  Ticket, 
  Send, 
  CheckCircle, 
  AlertCircle,
  User,
  Mail,
  Phone,
  Building,
  FileText,
  Tag,
  AlertTriangle,
  Copy,
  Check
} from "lucide-react";
import { Link } from "react-router-dom";
import { sendEmail } from "@/lib/email";

const categories = [
  { value: "telephonie", label: "Téléphonie" },
  { value: "internet", label: "Internet / Connexion" },
  { value: "equipement", label: "Équipement" },
  { value: "facturation", label: "Facturation" },
  { value: "autre", label: "Autre" }
];

const priorities = [
  { value: "low", label: "Basse", color: "text-green-600" },
  { value: "medium", label: "Moyenne", color: "text-yellow-600" },
  { value: "high", label: "Haute", color: "text-orange-600" },
  { value: "urgent", label: "Urgente", color: "text-red-600" }
];

function generateTicketNumber(): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TK${year}${month}${day}-${random}`;
}

export function NouveauTicket() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    category: "",
    priority: "medium",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
      if (ticketNumber) {
        navigator.clipboard.writeText(ticketNumber);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const newTicketNumber = generateTicketNumber();

    try {
      const { error } = await supabase
        .from("tickets")
        .insert({
          ticket_number: newTicketNumber,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          company: formData.company || null,
          subject: formData.subject,
          category: formData.category,
          priority: formData.priority,
          description: formData.description,
          status: "open"
        });

        if (error) throw error;

        // Notify support AND client via Resend
        await Promise.all([
          // Notification Support
          sendEmail({
            to: "support@t-link.fr",
            subject: `[NOUVEAU TICKET] ${newTicketNumber} - ${formData.subject}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
                <h2 style="color: #2563eb;">Nouveau Ticket de Support</h2>
                <p>Un nouveau ticket a été créé sur la plateforme.</p>
                <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Numéro :</strong> ${newTicketNumber}</p>
                  <p><strong>Client :</strong> ${formData.name} (${formData.email})</p>
                  <p><strong>Sujet :</strong> ${formData.subject}</p>
                  <p><strong>Catégorie :</strong> ${formData.category}</p>
                  <p><strong>Priorité :</strong> ${formData.priority}</p>
                </div>
                <p><strong>Description :</strong></p>
                <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; font-style: italic;">
                  ${formData.description}
                </div>
                <a href="${window.location.origin}/admin/tickets" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 25px;">Gérer les tickets</a>
              </div>
            `
          }),
          // Confirmation Client
          sendEmail({
            to: formData.email,
            subject: `Confirmation de votre demande de support - ${newTicketNumber}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
                <h2 style="color: #2563eb;">Support T-Link</h2>
                <p>Bonjour ${formData.name},</p>
                <p>Nous avons bien reçu votre demande de support. Un conseiller l'étudiera dans les plus brefs délais.</p>
                <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e2e8f0;">
                  <p style="margin-top: 0;"><strong>Votre numéro de ticket :</strong></p>
                  <p style="font-family: monospace; font-size: 24px; font-bold; color: #2563eb; margin: 10px 0;">${newTicketNumber}</p>
                  <p style="margin-bottom: 0; font-size: 14px; color: #64748b;">Conservez précieusement ce numéro pour suivre votre demande.</p>
                </div>
                <p>Vous pouvez suivre l'avancement de votre ticket en temps réel ici :</p>
                <a href="${window.location.origin}/support/suivi" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px;">Suivre mon ticket</a>
                <hr style="margin: 30px 0; border: 0; border-top: 1px solid #e2e8f0;" />
                <p style="font-size: 12px; color: #64748b;">Ceci est un message automatique, merci de ne pas y répondre directement.</p>
              </div>
            `
          })
        ]);

        setTicketNumber(newTicketNumber);
        setSubmitStatus("success");
    } catch (error: any) {
      console.error("Error creating ticket:", error);
      setErrorMessage(error.message || "Une erreur est survenue");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <Layout>
        <SEO title="Ticket Créé | Support T-Link" />
        <section className="min-h-screen flex items-center pt-40 pb-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">
                Ticket créé avec succès !
              </h1>
              <p className="text-slate-600 mb-6">
                Votre demande a été enregistrée. Notre équipe vous répondra dans les plus brefs délais.
              </p>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8 relative group">
                  <p className="text-sm text-slate-500 mb-2">Numéro de ticket</p>
                  <div className="flex items-center justify-center gap-3">
                    <p className="text-2xl font-bold text-primary">{ticketNumber}</p>
                    <button
                      onClick={handleCopy}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-primary relative"
                      title="Copier le numéro"
                    >
                      {copied ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              <p className="text-sm text-slate-500 mb-8">
                Conservez ce numéro pour suivre l'avancement de votre demande.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/support"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  Retour au Support
                </Link>
                <button
                  onClick={() => {
                    setSubmitStatus("idle");
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      subject: "",
                      category: "",
                      priority: "medium",
                      description: ""
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
                >
                  Créer un autre ticket
                </button>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO 
        title="Nouveau Ticket | Support T-Link" 
        description="Créez un ticket de support pour obtenir de l'aide de notre équipe technique."
      />
      
      <section className="relative min-h-[40vh] flex items-center pt-40 pb-16 overflow-hidden bg-deep-navy -mt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.2),transparent_70%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-50 via-slate-50/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Ticket className="w-4 h-4 text-[#2DD4BF]" />
              <span className="text-white/90 text-[14px] font-semibold tracking-wide">NOUVEAU TICKET</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
              Créer une demande <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
                de support
              </span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl">
              Décrivez votre problème ou question et notre équipe vous répondra rapidement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-slate-100">
              {submitStatus === "error" && (
                <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-800">Erreur</p>
                    <p className="text-red-600 text-sm">{errorMessage}</p>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <User className="w-4 h-4" />
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Mail className="w-4 h-4" />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="jean@entreprise.fr"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Phone className="w-4 h-4" />
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="04 XX XX XX XX"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Building className="w-4 h-4" />
                    Entreprise
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <FileText className="w-4 h-4" />
                  Sujet *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="Décrivez brièvement votre demande"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Tag className="w-4 h-4" />
                    Catégorie *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    Priorité
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  >
                    {priorities.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <FileText className="w-4 h-4" />
                  Description détaillée *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Décrivez votre problème ou question en détail. Plus vous donnez d'informations, plus nous pourrons vous aider efficacement."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Envoyer le ticket
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default NouveauTicket;
