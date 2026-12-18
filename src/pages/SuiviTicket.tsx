import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { supabase } from "@/lib/supabase";
import { 
  Search, 
  Ticket as TicketIcon, 
  Mail, 
  AlertCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Calendar,
  Building,
    User,
    ArrowLeft,
    Copy,
    Check,
    Send
  } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { sendEmail } from "@/lib/email";

const formatDate = (date: string | Date, showTime: boolean = false) => {

  const d = new Date(date);
  if (showTime) {
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).replace('à', 'à');
  }
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

const statusConfig = {
  open: { label: "Ouvert", color: "bg-blue-100 text-blue-700", icon: Clock },
  in_progress: { label: "En cours", color: "bg-yellow-100 text-yellow-700", icon: AlertTriangle },
  resolved: { label: "Résolu", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  closed: { label: "Fermé", color: "bg-slate-100 text-slate-700", icon: TicketIcon },
};

const priorityConfig = {
  low: { label: "Basse", color: "text-green-600" },
  medium: { label: "Moyenne", color: "text-yellow-600" },
  high: { label: "Haute", color: "text-orange-600" },
  urgent: { label: "Urgente", color: "text-red-600" }
};

const categoryLabels: Record<string, string> = {
  telephonie: "Téléphonie",
  internet: "Internet / Connexion",
  equipement: "Équipement",
  facturation: "Facturation",
  autre: "Autre"
};

export function SuiviTicket() {
  const [searchParams] = useSearchParams();
  const [ticketNumber, setTicketNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
    const [ticket, setTicket] = useState<any>(null);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [messages, setMessages] = useState<any[]>([]);
    const [showForgot, setShowForgot] = useState(false);
    const [forgotEmail, setForgotEmail] = useState("");
    const [forgotSuccess, setForgotSuccess] = useState(false);
    const [userTickets, setUserTickets] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [ticketFromUrl, setTicketFromUrl] = useState(false);

    useEffect(() => {
      const ticketParam = searchParams.get("ticket");
      if (ticketParam) {
        setTicketNumber(ticketParam.toUpperCase());
        setTicketFromUrl(true);
      }
    }, [searchParams]);

    // Session management for 30 minutes
    useEffect(() => {
      const savedSession = localStorage.getItem("ticket_session");
      if (savedSession) {
        try {
          const session = JSON.parse(savedSession);
          const now = new Date().getTime();
          // 30 minutes = 30 * 60 * 1000 ms
          if (now < session.expiresAt) {
            setTicket(session.ticket);
            setTicketNumber(session.ticket.ticket_number);
            setEmail(session.ticket.email);
          } else {
            localStorage.removeItem("ticket_session");
          }
        } catch (err) {
          localStorage.removeItem("ticket_session");
        }
      }
    }, []);

    const saveSession = (ticketData: any) => {
      const expiresAt = new Date().getTime() + (30 * 60 * 1000); // 30 minutes
      localStorage.setItem("ticket_session", JSON.stringify({
        ticket: ticketData,
        expiresAt
      }));
    };

    const handleCopy = (text: string) => {

      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    const handleForgotSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);
      setError("");
      setUserTickets([]);
      setForgotSuccess(false);

      try {
        const { data, error: fetchError } = await supabase
          .from("tickets")
          .select("ticket_number, subject, created_at, status")
          .eq("email", forgotEmail.trim().toLowerCase())
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;

        if (!data || data.length === 0) {
          throw new Error("Aucun ticket trouvé pour cette adresse email.");
        }

        setUserTickets(data);
        setForgotSuccess(true);
      } catch (err: any) {
        console.error("Error fetching tickets by email:", err);
        setError(err.message || "Une erreur est survenue.");
      } finally {
        setIsLoading(false);
      }
    };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setTicket(null);

    try {
      const { data, error: fetchError } = await supabase
        .from("tickets")
        .select("*")
        .eq("ticket_number", ticketNumber.trim().toUpperCase())
        .eq("email", email.trim().toLowerCase())
        .single();

      if (fetchError) {
        if (fetchError.code === "PGRST116") {
          throw new Error("Aucun ticket trouvé avec ces identifiants.");
        }
        throw fetchError;
      }

      setTicket(data);
      saveSession(data);
      fetchMessages(data.id);
    } catch (err: any) {
      console.error("Error fetching ticket:", err);
      setError(err.message || "Une erreur est survenue lors de la recherche.");
    } finally {
      setIsLoading(false);
    }
  };

    const fetchMessages = async (ticketId: string) => {
      try {
        const { data, error } = await supabase
          .from("ticket_messages")
          .select("*")
          .eq("ticket_id", ticketId)
          .order("created_at", { ascending: true });
        
        if (error) throw error;
        setMessages(data || []);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newMessage.trim() || !ticket || isSendingMessage) return;

      setIsSendingMessage(true);
      try {
        // 1. Insert message into Supabase
        const { data, error } = await supabase
          .from("ticket_messages")
          .insert([{
            ticket_id: ticket.id,
            sender_type: 'client',
            message: newMessage.trim()
          }])
          .select()
          .single();

        if (error) throw error;

        setMessages(prev => [...prev, data]);
        setNewMessage("");

        // 2. Notify support by email via Resend
        await sendEmail({
          to: "support@tlinkoperateur.com",
          subject: `[TICKET ${ticket.ticket_number}] Nouveau message client`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #2563eb;">Support T-Link - Notification</h2>
              <p>Un client a ajouté un nouveau message au ticket <strong>${ticket.ticket_number}</strong> (${ticket.subject}).</p>
              <p><strong>Client :</strong> ${ticket.name} (${ticket.email})</p>
              <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #2563eb; margin: 20px 0;">
                <p style="margin: 0; font-style: italic;">"${newMessage.trim()}"</p>
              </div>
              <p>Vous pouvez répondre depuis la plateforme d'administration :</p>
              <a href="${window.location.origin}/admin/tickets" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px;">Gérer les tickets</a>
            </div>
          `
        });

        toast.success("Message envoyé au support");
      } catch (err) {
        console.error("Error sending message:", err);
        toast.error("Erreur lors de l'envoi du message");
      } finally {
        setIsSendingMessage(false);
      }
    };


  useEffect(() => {
    if (ticket?.id) {
      fetchMessages(ticket.id);
    }
  }, [ticket?.id]);

  return (
    <Layout>
      <SEO 
        title="Suivi de Ticket | Support T-Link" 
        description="Suivez l'avancement de votre demande de support en temps réel."
      />
      
      <section className="relative min-h-[40vh] flex items-center pt-40 pb-16 overflow-hidden bg-deep-navy -mt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.2),transparent_70%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-50 via-slate-50/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Search className="w-4 h-4 text-[#2DD4BF]" />
              <span className="text-white/90 text-[14px] font-semibold tracking-wide">SUIVI DE DEMANDE</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
              Suivre mon <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#2563EB]">
                ticket
              </span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl">
              Entrez votre numéro de ticket et votre adresse email pour consulter l'état de votre demande.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 min-h-[60vh]">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {!ticket ? (
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-slate-100 max-w-2xl mx-auto">
                    {!showForgot ? (
                      <form onSubmit={handleSearch} className="space-y-6">
                        <div className="flex items-center justify-between mb-2">
                          <h2 className="text-xl font-bold text-slate-900">Consulter un ticket</h2>
                        </div>

                        {ticketFromUrl && ticketNumber && (
                          <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-primary font-medium text-sm">Numéro de ticket pré-rempli</p>
                              <p className="text-slate-600 text-sm">Entrez votre email pour accéder à votre ticket.</p>
                            </div>
                          </div>
                        )}
                        
                        {error && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <p className="text-red-600 text-sm font-medium">{error}</p>
                        </div>
                      )}

                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                          <TicketIcon className="w-4 h-4" />
                          Numéro de ticket
                        </label>
                        <input
                          type="text"
                          value={ticketNumber}
                          onChange={(e) => setTicketNumber(e.target.value)}
                          required
                          placeholder="Ex: TK231230-ABCD"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all uppercase"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                          <Mail className="w-4 h-4" />
                          Email associé
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder="votre@email.fr"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                      >
                        {isLoading ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Search className="w-5 h-5" />
                            Rechercher
                          </>
                        )}
                      </button>

                      <div className="text-center pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setShowForgot(true);
                            setError("");
                          }}
                          className="text-primary font-semibold hover:underline text-sm"
                        >
                          Numéro de ticket oublié ?
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <button
                        onClick={() => {
                          setShowForgot(false);
                          setError("");
                          setForgotSuccess(false);
                        }}
                        className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium text-sm mb-4"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Retour à la recherche
                      </button>

                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Retrouver mes tickets</h2>
                        <p className="text-slate-500 text-sm">
                          Saisissez votre adresse email pour retrouver tous vos tickets en cours.
                        </p>
                      </div>

                      {error && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <p className="text-red-600 text-sm font-medium">{error}</p>
                        </div>
                      )}

                      {!forgotSuccess ? (
                        <form onSubmit={handleForgotSubmit} className="space-y-6">
                          <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                              <Mail className="w-4 h-4" />
                              Votre adresse email
                            </label>
                            <input
                              type="email"
                              value={forgotEmail}
                              onChange={(e) => setForgotEmail(e.target.value)}
                              required
                              placeholder="votre@email.fr"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                          >
                            {isLoading ? (
                              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <>
                                <Search className="w-5 h-5" />
                                Retrouver mes tickets
                              </>
                            )}
                          </button>
                        </form>
                      ) : (
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-xl mb-6">
                            <p className="text-green-700 text-sm font-medium">
                              {userTickets.length} ticket(s) trouvé(s) pour {forgotEmail}
                            </p>
                          </div>
                          
                          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {userTickets.map((t, idx) => (
                              <div 
                                key={idx}
                                className="p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all cursor-pointer group"
                                onClick={() => {
                                  setTicketNumber(t.ticket_number);
                                  setEmail(forgotEmail);
                                  setShowForgot(false);
                                  handleSearch({ preventDefault: () => {} } as any);
                                }}
                              >
                                <div className="flex justify-between items-start mb-1">
                                  <span className="text-primary font-mono font-bold text-sm">
                                    {t.ticket_number}
                                  </span>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${statusConfig[t.status as keyof typeof statusConfig]?.color || "bg-slate-100 text-slate-700"}`}>
                                    {statusConfig[t.status as keyof typeof statusConfig]?.label || t.status}
                                  </span>
                                </div>
                                <h4 className="text-slate-900 font-bold text-sm line-clamp-1 group-hover:text-primary transition-colors">
                                  {t.subject}
                                </h4>
                                <p className="text-[11px] text-slate-400 mt-1">
                                  Créé le {formatDate(t.created_at)}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (

                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <button
                    onClick={() => {
                      setTicket(null);
                      localStorage.removeItem("ticket_session");
                    }}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium mb-4"
                  >

                  <ArrowLeft className="w-4 h-4" />
                  Nouvelle recherche
                </button>

                <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
                  {/* Header */}
                  <div className="bg-slate-900 p-8 text-white">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[#2DD4BF] font-mono font-bold tracking-wider">
                                {ticket.ticket_number}
                              </span>
                              <button
                                onClick={() => handleCopy(ticket.ticket_number)}
                                className="p-1 hover:bg-white/10 rounded transition-colors text-white/40 hover:text-[#2DD4BF]"
                                title="Copier le numéro"
                              >
                                {copied ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusConfig[ticket.status as keyof typeof statusConfig]?.color || "bg-slate-100 text-slate-700"}`}>
                              {statusConfig[ticket.status as keyof typeof statusConfig]?.label || ticket.status}
                            </span>
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold text-white">{ticket.subject}</h2>
                        </div>
                      <div className="text-left md:text-right">
                          <div className="flex items-center md:justify-end gap-2 text-white/60 text-sm mb-1">
                            <Calendar className="w-4 h-4" />
                            Créé le {formatDate(ticket.created_at)}
                          </div>
                          <div className="flex items-center md:justify-end gap-2 text-white/60 text-sm">
                            <Clock className="w-4 h-4" />
                            Dernière mise à jour : {formatDate(ticket.updated_at || ticket.created_at, true)}
                          </div>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-8 md:p-12">
                    <div className="grid md:grid-cols-3 gap-8">
                      {/* Main Info */}
                      <div className="md:col-span-2 space-y-8">
                        <div>
                          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-4">
                            <FileText className="w-5 h-5 text-primary" />
                            Description du problème
                          </h3>
                          <div className="bg-slate-50 rounded-2xl p-6 text-slate-700 whitespace-pre-wrap leading-relaxed border border-slate-100">
                            {ticket.description}
                          </div>
                        </div>

                          {/* Status timeline simplified */}
                          <div className="space-y-8">
                            <div>
                              <h3 className="text-lg font-bold text-slate-900 mb-4">Historique</h3>
                              <div className="space-y-4">
                                <div className="flex gap-4">
                                  <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20" />
                                    <div className="w-0.5 h-full bg-slate-200 mt-2" />
                                  </div>
                                  <div>
                                      <p className="font-semibold text-slate-900">Ticket créé</p>
                                      <p className="text-sm text-slate-500">Votre demande a été enregistrée avec succès.</p>
                                      <p className="text-xs text-slate-400 mt-1">{formatDate(ticket.created_at, true)}</p>
                                    </div>
                                  </div>
                                  
                                  {ticket.status !== 'open' && (
                                    <div className="flex gap-4">
                                      <div className="flex flex-col items-center">
                                        <div className={`w-3 h-3 rounded-full ${ticket.status === 'resolved' || ticket.status === 'closed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                                      </div>
                                      <div>
                                        <p className="font-semibold text-slate-900">
                                          Statut mis à jour : {statusConfig[ticket.status as keyof typeof statusConfig]?.label}
                                        </p>
                                        <p className="text-sm text-slate-500">Notre équipe traite votre demande.</p>
                                        <p className="text-xs text-slate-400 mt-1">{formatDate(ticket.updated_at || ticket.created_at, true)}</p>
                                      </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Messaging Section */}
                            <div>
                              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-6">
                                <Mail className="w-5 h-5 text-primary" />
                                Échanges avec le support
                              </h3>
                              
                              <div className="space-y-4">
                                {messages.length === 0 ? (
                                  <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-8 text-center">
                                    <p className="text-slate-400 text-sm italic">
                                      Aucun message pour le moment. Vous recevrez un email dès qu'un conseiller vous répondra.
                                    </p>
                                  </div>
                                ) : (
                                  messages.map((msg) => (
                                      <div 
                                        key={msg.id} 
                                        className={`flex flex-col max-w-[85%] rounded-2xl p-4 ${
                                          msg.sender_type === 'admin' 
                                            ? "bg-slate-100 text-slate-800 rounded-tl-none self-start" 
                                            : "bg-primary text-white ml-auto rounded-tr-none"
                                        }`}
                                      >
                                        <p className={`text-sm leading-relaxed ${msg.sender_type === 'admin' ? "text-slate-800" : "text-white"}`}>{msg.message}</p>
                                      <span className={`text-[10px] mt-2 font-medium opacity-70 ${
                                        msg.sender_type === 'admin' ? "text-slate-500" : "text-white/80"
                                      }`}>
                                        {msg.sender_type === 'admin' ? "Support T-Link" : "Vous"} • {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                      </span>
                                    </div>
                                  ))
                                  )}
                                </div>

                                <form onSubmit={handleSendMessage} className="mt-8 relative">
                                  <input
                                    type="text"
                                    placeholder="Répondre au support..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    className="w-full pl-6 pr-14 py-4 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm text-sm"
                                  />
                                  <button
                                    type="submit"
                                    disabled={!newMessage.trim() || isSendingMessage}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50"
                                  >
                                    {isSendingMessage ? (
                                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                      <Send className="w-4 h-4" />
                                    )}
                                  </button>
                                </form>
                                <p className="text-[10px] text-slate-400 text-center mt-3 italic">
                                  Le support recevra une notification dès l'envoi de votre message.
                                </p>
                              </div>
                            </div>

                        </div>

                      {/* Sidebar Info */}
                      <div className="space-y-6">
                        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                          <h4 className="font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Informations</h4>
                          
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Catégorie</p>
                              <p className="text-slate-700 font-medium">{categoryLabels[ticket.category] || ticket.category}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Priorité</p>
                              <p className={`font-bold ${priorityConfig[ticket.priority as keyof typeof priorityConfig]?.color || "text-slate-700"}`}>
                                {priorityConfig[ticket.priority as keyof typeof priorityConfig]?.label || ticket.priority}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Demandeur</p>
                              <div className="flex items-center gap-2 text-slate-700">
                                <User className="w-4 h-4 text-slate-400" />
                                <span className="font-medium">{ticket.name}</span>
                              </div>
                            </div>
                            {ticket.company && (
                              <div>
                                <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Entreprise</p>
                                <div className="flex items-center gap-2 text-slate-700">
                                  <Building className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium">{ticket.company}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                          <h4 className="font-bold text-primary mb-2">Besoin d'aide ?</h4>
                          <p className="text-sm text-slate-600 mb-4">
                            Si vous avez des informations complémentaires à nous transmettre, n'hésitez pas à nous contacter par téléphone en rappelant votre numéro de ticket.
                          </p>
                          <a href="tel:0481683400" className="text-primary font-bold hover:underline">
                            04 81 68 34 00
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default SuiviTicket;
