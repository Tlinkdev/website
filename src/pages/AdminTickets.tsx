import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

// Local cn function to bypass import issues
const cn = (...classes: any[]) => classes.filter(Boolean).join(" ");

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Trash2, 
  LogOut, 
  Eye, 
  Search, 
  ShieldAlert,
  Calendar,
  Menu,
  MoreVertical,
  CheckCircle2,
  Mail,
  X,
  FileText,
  TrendingUp,
  Clock,
  Ticket,
  AlertTriangle,
  Building,
  Phone,
  Tag,
  Send
} from "lucide-react";
import { sendEmail } from "@/lib/email";

interface UserSession {
  id: string;
  username: string;
  role: string;
}

interface TicketData {
  id: string;
  ticket_number: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  category: string;
  priority: string;
  description: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface Message {
  id: string;
  ticket_id: string;
  sender_type: 'admin' | 'client';
  message: string;
  admin_name?: string;
  created_at: string;
}

const statusLabels: Record<string, { label: string; color: string }> = {
  open: { label: "Ouvert", color: "bg-blue-100 text-blue-700" },
  in_progress: { label: "En cours", color: "bg-yellow-100 text-yellow-700" },
  resolved: { label: "Résolu", color: "bg-green-100 text-green-700" },
  closed: { label: "Fermé", color: "bg-slate-100 text-slate-700" }
};

const priorityLabels: Record<string, { label: string; color: string }> = {
  low: { label: "Basse", color: "bg-green-100 text-green-700" },
  medium: { label: "Moyenne", color: "bg-yellow-100 text-yellow-700" },
  high: { label: "Haute", color: "bg-orange-100 text-orange-700" },
  urgent: { label: "Urgente", color: "bg-red-100 text-red-700" }
};

const categoryLabels: Record<string, string> = {
  telephonie: "Téléphonie",
  internet: "Internet",
  equipement: "Équipement",
  facturation: "Facturation",
  autre: "Autre"
};

export function AdminTickets() {
  const [tickets, setTickets] = useState<TicketData[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<TicketData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<TicketData | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('page-ready'));
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/admin/login");
        return;
      }
      
      const user = {
        id: session.user.id,
        username: session.user.email?.split("@")[0] || "Admin",
        role: session.user.user_metadata?.role || "admin"
      };
      
      setCurrentUser(user);
      fetchTickets();
    };

    checkSession();
  }, [navigate]);

  useEffect(() => {
    if (selectedTicket) {
      fetchMessages(selectedTicket.id);
    } else {
      setMessages([]);
      setNewMessage("");
    }
  }, [selectedTicket]);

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
    if (!newMessage.trim() || !selectedTicket || isSendingMessage) return;

    setIsSendingMessage(true);
    try {
      const { data, error } = await supabase
        .from("ticket_messages")
        .insert([{
          ticket_id: selectedTicket.id,
          sender_type: 'admin',
          message: newMessage.trim(),
          admin_name: currentUser?.username
        }])
        .select()
        .single();

      if (error) throw error;

      setMessages(prev => [...prev, data]);
      setNewMessage("");

      await sendEmail({
        to: selectedTicket.email,
        subject: `Nouveau message pour votre ticket ${selectedTicket.ticket_number}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px;">
            <h2 style="color: #2563eb;">Support T-Link</h2>
            <p>Bonjour ${selectedTicket.name},</p>
            <p>Un administrateur a ajouté un nouveau message à votre ticket <strong>${selectedTicket.ticket_number}</strong> (${selectedTicket.subject}).</p>
            <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #2563eb; margin: 20px 0;">
              <p style="margin: 0; font-style: italic;">"${newMessage.trim()}"</p>
            </div>
            <p>Vous pouvez consulter l'historique complet et répondre ici :</p>
            <a href="${window.location.origin}/support/suivi" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px;">Suivre mon ticket</a>
            <hr style="margin: 30px 0; border: 0; border-top: 1px solid #e2e8f0;" />
            <p style="font-size: 12px; color: #64748b;">Ceci est un message automatique, merci de ne pas y répondre directement.</p>
          </div>
        `
      });

      toast.success("Message envoyé et client notifié");
    } catch (err) {
      console.error("Error sending message:", err);
      toast.error("Erreur lors de l'envoi du message");
    } finally {
      setIsSendingMessage(false);
    }
  };

  useEffect(() => {
    let results = tickets;
    
    if (statusFilter !== "all") {
      results = results.filter(t => t.status === statusFilter);
    }
    
    if (searchTerm) {
      results = results.filter(t => 
        t.ticket_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredTickets(results);
  }, [searchTerm, tickets, statusFilter]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      
      if (data) {
        setTickets(data);
        setFilteredTickets(data);
      }
    } catch (err) {
      toast.error("Erreur de chargement des tickets");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const updateTicketStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("tickets")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);
    
    if (error) {
      toast.error("Erreur lors de la mise à jour");
    } else {
      toast.success("Statut mis à jour");
      
      const ticket = tickets.find(t => t.id === id);
      if (ticket && newStatus === "resolved") {
        await sendEmail({
          to: ticket.email,
          subject: `Votre ticket ${ticket.ticket_number} est résolu`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #10b981;">Ticket Résolu</h2>
              <p>Bonjour ${ticket.name},</p>
              <p>Nous vous informons que votre ticket <strong>${ticket.ticket_number}</strong> (${ticket.subject}) a été marqué comme <strong>résolu</strong> par notre équipe technique.</p>
              <p>Si vous avez d'autres questions, n'hésitez pas à nous recontacter.</p>
              <a href="${window.location.origin}/support/suivi" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px;">Voir les détails</a>
              <hr style="margin: 30px 0; border: 0; border-top: 1px solid #e2e8f0;" />
              <p style="font-size: 12px; color: #64748b;">Support T-Link</p>
            </div>
          `
        });
      }

      setTickets(prev => prev.map(t => 
        t.id === id ? { ...t, status: newStatus } : t
      ));
      if (selectedTicket?.id === id) {
        setSelectedTicket(prev => prev ? { ...prev, status: newStatus } : null);
      }
    }
  };

  const deleteTicket = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce ticket ?")) return;
    
    const { error } = await supabase.from("tickets").delete().eq("id", id);
    if (error) {
      toast.error("Erreur lors de la suppression");
    } else {
      toast.success("Ticket supprimé");
      fetchTickets();
      if (selectedTicket?.id === id) setSelectedTicket(null);
    }
  };

  const openCount = tickets.filter(t => t.status === "open").length;
  const inProgressCount = tickets.filter(t => t.status === "in_progress").length;
  const urgentCount = tickets.filter(t => t.priority === "urgent" || t.priority === "high").length;

  const renderSidebar = (isMobile = false) => {
    const isOpen = isMobile ? true : isSidebarOpen;
    return (
      <div className="flex flex-col h-full bg-[#1e293b] text-slate-300">
        <div className="p-6">
<div className={cn("flex items-center gap-3 font-bold text-xl text-white", !isOpen && "justify-center")}>
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=200&height=200&resize=contain" 
                alt="T-Link Logo" 
                className="w-10 h-10 object-contain"
              />
              {isOpen && <span>T-Link Admin</span>}
            </div>
        </div>

        <div className="px-4 py-4">
          <div className={cn("text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-4", !isOpen && "text-center")}>
            Gestion
          </div>
          <nav className="space-y-1">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                "hover:bg-slate-800 hover:text-white",
                !isOpen && "justify-center px-0"
              )}
            >
              <Mail className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-white" />
              {isOpen && <span>Messages</span>}
            </button>
            
            <button
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-900/40",
                !isOpen && "justify-center px-0"
              )}
            >
              <Ticket className="w-5 h-5 shrink-0 text-white" />
              {isOpen && (
                <>
                  <span>Tickets</span>
                  {openCount > 0 && (
                    <span className="ml-auto bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ring-2 ring-[#1e293b]">
                      {openCount}
                    </span>
                  )}
                </>
              )}
              {!isOpen && openCount > 0 && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[#1e293b]" />
              )}
            </button>
          </nav>
        </div>

        <div className="p-4 mt-auto border-t border-slate-800">
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-red-500/10 rounded-xl px-4",
              isOpen ? "justify-start" : "justify-center px-0"
            )}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {isOpen && <span>Déconnexion</span>}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row font-sans">
      <header className="md:hidden bg-[#1e293b] text-white p-4 sticky top-0 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2 font-bold text-lg">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <span>Tickets</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white hover:bg-slate-800">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </header>

      {isMobileMenuOpen && (
        <>
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-72 z-50 transition-transform duration-300 transform md:hidden translate-x-0 shadow-2xl">
            {renderSidebar(true)}
          </aside>
        </>
      )}

      <aside className={cn(
        "transition-all duration-300 hidden md:block sticky top-0 h-screen shadow-xl z-20 overflow-hidden",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        {renderSidebar(false)}
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 h-16 sticky top-0 z-30 hidden md:block">
          <div className="h-full px-8 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-500 hover:bg-slate-100 rounded-lg">
                <Menu className="w-5 h-5" />
              </Button>
              <nav className="flex items-center gap-2 text-sm">
                <span className="text-slate-400">Dashboard</span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-semibold">Tickets</span>
              </nav>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900 leading-tight">{currentUser?.username}</p>
                  <p className="text-[10px] text-blue-600 font-bold uppercase tracking-tighter">{currentUser?.role}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
                  {currentUser?.username?.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto w-full animate-in fade-in duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Total Tickets", value: tickets.length, icon: Ticket, color: "blue", trend: "Total" },
              { label: "Ouverts", value: openCount, icon: Mail, color: "amber", trend: "À traiter" },
              { label: "En cours", value: inProgressCount, icon: Clock, color: "indigo", trend: "Actifs" },
              { label: "Urgents", value: urgentCount, icon: AlertTriangle, color: "red", trend: "Priorité" }
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300",
                      stat.color === "blue" ? "bg-blue-50 text-blue-600" :
                      stat.color === "amber" ? "bg-amber-50 text-amber-600" :
                      stat.color === "red" ? "bg-red-50 text-red-600" :
                      "bg-indigo-50 text-indigo-600"
                    )}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className={cn(
                      "bg-transparent text-[10px] font-bold",
                      stat.color === "blue" ? "text-blue-600" :
                      stat.color === "amber" ? "text-amber-600" :
                      stat.color === "red" ? "text-red-600" :
                      "text-indigo-600"
                    )}>
                      {stat.trend}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                    <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                  </div>
                </CardContent>
                <div className={cn(
                  "h-1.5 w-full",
                  stat.color === "blue" ? "bg-blue-500" :
                  stat.color === "amber" ? "bg-amber-500" :
                  stat.color === "red" ? "bg-red-500" :
                  "bg-indigo-500"
                )} />
              </Card>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <Input 
                placeholder="Rechercher par numéro, nom, email..." 
                className="pl-12 h-12 border-slate-200 bg-white shadow-sm rounded-2xl focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-3 w-full md:w-auto flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-12 px-4 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700"
              >
                <option value="all">Tous les statuts</option>
                <option value="open">Ouverts</option>
                <option value="in_progress">En cours</option>
                <option value="resolved">Résolus</option>
                <option value="closed">Fermés</option>
              </select>
              <Button 
                variant="outline" 
                className="h-12 bg-white flex-1 md:flex-none gap-2 rounded-2xl border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-6" 
                onClick={fetchTickets}
              >
                <TrendingUp className="w-4 h-4" /> Actualiser
              </Button>
            </div>
          </div>

          <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden bg-white rounded-3xl">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="font-bold text-slate-600 py-6">Ticket</TableHead>
                    <TableHead className="font-bold text-slate-600">Demandeur</TableHead>
                    <TableHead className="font-bold text-slate-600 hidden lg:table-cell">Sujet</TableHead>
                    <TableHead className="font-bold text-slate-600">Statut</TableHead>
                    <TableHead className="font-bold text-slate-600">Priorité</TableHead>
                    <TableHead className="font-bold text-slate-600">Date</TableHead>
                    <TableHead className="text-right font-bold text-slate-600 px-8">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTickets.map((ticket) => (
                    <TableRow 
                      key={ticket.id} 
                      className={cn(
                        "group cursor-pointer transition-all duration-200 border-slate-50",
                        ticket.status === "open" ? "bg-blue-50/30" : "hover:bg-slate-50"
                      )}
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <TableCell className="py-5">
                        <span className="font-mono text-sm font-bold text-primary">{ticket.ticket_number}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border",
                            ticket.status === "open" ? "bg-blue-600 text-white border-blue-500" : "bg-slate-100 text-slate-600 border-slate-200"
                          )}>
                            {ticket.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex flex-col min-w-[120px]">
                            <span className="text-slate-900 text-sm truncate font-medium">{ticket.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium truncate">{ticket.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell max-w-[200px]">
                        <span className="text-slate-700 text-sm truncate block">{ticket.subject}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn("rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase", statusLabels[ticket.status]?.color || "bg-slate-100")}>
                          {statusLabels[ticket.status]?.label || ticket.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn("rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase", priorityLabels[ticket.priority]?.color || "bg-slate-100")}>
                          {priorityLabels[ticket.priority]?.label || ticket.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-900">{new Date(ticket.created_at).toLocaleDateString()}</span>
                          <span className="text-[10px] text-slate-400">{new Date(ticket.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right px-8" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-white hover:shadow-md transition-all">
                              <MoreVertical className="w-4 h-4 text-slate-400" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-2xl border-slate-100">
                            <DropdownMenuItem onClick={() => setSelectedTicket(ticket)} className="flex gap-3 rounded-xl py-2.5 cursor-pointer text-slate-700 font-medium">
                              <Eye className="w-4 h-4 text-blue-600" /> Voir les détails
                            </DropdownMenuItem>
                            <div className="h-px bg-slate-100 my-1 mx-1" />
                            <DropdownMenuItem onClick={() => updateTicketStatus(ticket.id, "in_progress")} className="flex gap-3 rounded-xl py-2.5 cursor-pointer text-slate-700 font-medium">
                              <Clock className="w-4 h-4 text-yellow-600" /> Marquer en cours
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateTicketStatus(ticket.id, "resolved")} className="flex gap-3 rounded-xl py-2.5 cursor-pointer text-slate-700 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-green-600" /> Marquer résolu
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateTicketStatus(ticket.id, "closed")} className="flex gap-3 rounded-xl py-2.5 cursor-pointer text-slate-700 font-medium">
                              <X className="w-4 h-4 text-slate-600" /> Fermer le ticket
                            </DropdownMenuItem>
                            <div className="h-px bg-slate-100 my-1 mx-1" />
                            <DropdownMenuItem 
                              onClick={() => deleteTicket(ticket.id)}
                              className="flex gap-3 text-red-600 rounded-xl py-2.5 focus:bg-red-50 focus:text-red-700 cursor-pointer font-medium"
                            >
                              <Trash2 className="w-4 h-4" /> Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredTickets.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-32 text-slate-400">
                        <div className="flex flex-col items-center gap-3">
                          <div className="bg-slate-100 p-4 rounded-full">
                            <Ticket className="w-8 h-8 text-slate-300" />
                          </div>
                          <p className="text-sm font-medium">Aucun ticket trouvé</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </main>

      {selectedTicket && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in duration-300">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 md:p-10 text-white relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex flex-col gap-2">
                  <Badge variant="secondary" className="bg-white/20 text-white border-none w-fit px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                    {selectedTicket.ticket_number}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-black leading-tight mt-2">{selectedTicket.subject}</h2>
                </div>
                <button 
                  onClick={() => setSelectedTicket(null)}
                  className="p-3 hover:bg-white/20 rounded-2xl transition-all duration-200 text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 relative z-10">
                <Badge className={cn("rounded-lg px-3 py-1 text-xs font-bold", statusLabels[selectedTicket.status]?.color)}>
                  {statusLabels[selectedTicket.status]?.label}
                </Badge>
                <Badge className={cn("rounded-lg px-3 py-1 text-xs font-bold", priorityLabels[selectedTicket.priority]?.color)}>
                  {priorityLabels[selectedTicket.priority]?.label}
                </Badge>
                <div className="flex items-center gap-2 text-blue-100 text-xs font-bold">
                  <Calendar className="w-4 h-4" />
                  {new Date(selectedTicket.created_at).toLocaleDateString("fr-FR", { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>

            <div className="p-8 md:p-10 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Demandeur</p>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                      {selectedTicket.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-slate-900 font-bold">{selectedTicket.name}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email</p>
                  <a href={`mailto:${selectedTicket.email}`} className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4 group hover:bg-blue-100 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-200 flex items-center justify-center text-blue-700 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="text-blue-700 font-bold truncate">{selectedTicket.email}</span>
                  </a>
                </div>
                {selectedTicket.phone && (
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Téléphone</p>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                        <Phone className="w-5 h-5" />
                      </div>
                      <span className="text-slate-900 font-bold">{selectedTicket.phone}</span>
                    </div>
                  </div>
                )}
                {selectedTicket.company && (
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Entreprise</p>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                        <Building className="w-5 h-5" />
                      </div>
                      <span className="text-slate-900 font-bold">{selectedTicket.company}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600" /> Catégorie
                </p>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-slate-700 font-semibold">{categoryLabels[selectedTicket.category] || selectedTicket.category}</span>
                </div>
              </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" /> Description
                  </p>
                  <div className="bg-[#f8fafc] p-6 md:p-8 rounded-[2rem] border border-slate-100 text-slate-700 leading-relaxed text-sm shadow-inner min-h-[120px] whitespace-pre-wrap">
                    {selectedTicket.description}
                  </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" /> Échanges avec le client
                  </p>
                  
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {messages.length === 0 ? (
                      <p className="text-center py-8 text-slate-400 text-sm italic">
                        Aucun message pour le moment.
                      </p>
                    ) : (
                      messages.map((msg) => (
                        <div 
                          key={msg.id} 
                          className={cn(
                            "flex flex-col max-w-[85%] rounded-2xl p-4",
                            msg.sender_type === 'admin' 
                              ? "bg-blue-600 text-white ml-auto rounded-tr-none" 
                              : "bg-slate-100 text-slate-800 rounded-tl-none"
                          )}
                        >
                            <p className={cn(
                              "text-sm leading-relaxed",
                              msg.sender_type === 'admin' ? "text-white" : "text-slate-800"
                            )}>
                              {msg.message}
                            </p>
                            <span className={cn(
                              "text-[10px] mt-2 font-medium opacity-70",
                              msg.sender_type === 'admin' ? "text-blue-100" : "text-slate-500"
                            )}>
                              {msg.sender_type === 'admin' 
                                ? (msg.admin_name || "Admin") 
                                : selectedTicket.name} • {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleSendMessage} className="relative pt-2">
                    <Input
                      placeholder="Envoyer un message au client..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="pr-12 h-14 rounded-2xl border-slate-200 bg-white shadow-sm focus:ring-blue-500/10 focus:border-blue-500"
                    />
                    <Button 
                      type="submit"
                      disabled={!newMessage.trim() || isSendingMessage}
                      size="icon"
                      className="absolute right-2 top-[calc(50%+4px)] -translate-y-1/2 rounded-xl bg-blue-600 hover:bg-blue-700 h-10 w-10"
                    >
                      {isSendingMessage ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </form>
                  <p className="text-[10px] text-slate-400 text-center italic">
                    Le client recevra une notification par email à chaque message envoyé.
                  </p>
                </div>
              </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <Button variant="outline" onClick={() => setSelectedTicket(null)} className="rounded-2xl px-8 h-12 w-full sm:w-auto font-bold border-slate-200 text-slate-600">
                Fermer
              </Button>
              <div className="flex gap-3 w-full sm:w-auto flex-wrap">
                {selectedTicket.status !== "in_progress" && (
                  <Button 
                    variant="outline"
                    onClick={() => updateTicketStatus(selectedTicket.id, "in_progress")}
                    className="rounded-2xl h-12 flex-1 sm:flex-none px-6 font-bold bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100"
                  >
                    <Clock className="w-4 h-4 mr-2" /> En cours
                  </Button>
                )}
                {selectedTicket.status !== "resolved" && (
                  <Button 
                    onClick={() => updateTicketStatus(selectedTicket.id, "resolved")}
                    className="rounded-2xl h-12 flex-1 sm:flex-none px-6 font-bold bg-green-600 hover:bg-green-700 text-white"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Résolu
                  </Button>
                )}
                <Button 
                  variant="destructive" 
                  className="rounded-2xl h-12 px-6 shadow-lg shadow-red-900/10"
                  onClick={() => deleteTicket(selectedTicket.id)}
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminTickets;
