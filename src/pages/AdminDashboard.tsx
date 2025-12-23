import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { 
    Trash2, 
    LogOut, 
    UserPlus, 
    Eye, 
    Search, 
    Users, 
    MessageSquare, 
    ShieldAlert,
    Calendar,
    Filter,
    Menu,
    X,
    Mail,
    CheckCircle2,
    Clock,
    ArrowRight,
    User,
    LayoutDashboard,
    Lock
  } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserSession {
  id: string;
  username: string;
  role: string;
}

export function AdminDashboard() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("submissions");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  
  // New User Form State
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem("admin_user");
    if (!session) {
      navigate("/admin/login");
      return;
    }
    const user = JSON.parse(session);
    setCurrentUser(user);
    fetchData();
    
    // Auto-close sidebar on mobile
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, [navigate]);

  useEffect(() => {
    const results = submissions.filter(sub => 
      sub.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.message?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSubmissions(results);
  }, [searchTerm, submissions]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: subs } = await supabase
        .from("submissions")
        .select("*")
        .order("created_at", { ascending: false });
      
      const { data: usr } = await supabase.from("users_management").select("*");
      
      if (subs) {
        setSubmissions(subs);
        setFilteredSubmissions(subs);
      }
      if (usr) setUsers(usr);
    } catch (err) {
      toast.error("Erreur de chargement des données");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from("submissions")
      .update({ is_read: true })
      .eq("id", id);
    
    if (!error) {
      setSubmissions(prev => prev.map(s => s.id === id ? { ...s, is_read: true } : s));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_user");
    navigate("/admin/login");
  };

  const deleteSubmission = async (id: string) => {
    if (currentUser?.role !== "admin") {
      toast.error("Action non autorisée");
      return;
    }
    const { error } = await supabase.from("submissions").delete().eq("id", id);
    if (error) toast.error("Erreur lors de la suppression");
    else {
      toast.success("Message supprimé");
      fetchData();
    }
  };

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser?.role !== "admin") {
      toast.error("Action non autorisée");
      return;
    }
    const { error } = await supabase.from("users_management").insert([{ 
      username: newUsername, 
      password: newPassword,
      role: "user"
    }]);
    
    if (error) toast.error("Erreur lors de la création");
    else {
      toast.success("Utilisateur créé avec succès");
      setNewUsername("");
      setNewPassword("");
      fetchData();
    }
  };

  const deleteUser = async (id: string) => {
    if (currentUser?.role !== "admin") {
      toast.error("Action non autorisée");
      return;
    }
    const { error } = await supabase.from("users_management").delete().eq("id", id);
    if (error) toast.error("Erreur lors de la suppression");
    else {
      toast.success("Utilisateur supprimé");
      fetchData();
    }
  };

  const isAdmin = currentUser?.role === "admin";
  const unreadCount = submissions.filter(s => !s.is_read).length;

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "bg-[#0F172A] text-slate-300 transition-all duration-300 fixed md:relative z-50 h-screen overflow-y-auto",
        isSidebarOpen ? "w-72 translate-x-0" : "w-0 md:w-20 -translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/50">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/20">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          {isSidebarOpen && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-lg text-white whitespace-nowrap">T-Link Admin</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Infrastructures</p>
            </div>
          )}
        </div>

        <nav className="mt-8 px-4 space-y-1.5">
          <p className={cn("text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4", !isSidebarOpen && "text-center px-0")}>
            Menu
          </p>
          
          <button
            onClick={() => setActiveTab("submissions")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all relative group",
              activeTab === "submissions" 
                ? "bg-blue-600/10 text-blue-400 font-semibold shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]" 
                : "hover:bg-slate-800/50 hover:text-white"
            )}
          >
            <MessageSquare className={cn("w-5 h-5", activeTab === "submissions" ? "text-blue-400" : "group-hover:text-white")} />
            {isSidebarOpen && (
              <>
                <span className="flex-1 text-left">Messages</span>
                {unreadCount > 0 && (
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ring-4 ring-slate-900">
                    {unreadCount}
                  </span>
                )}
              </>
            )}
            {!isSidebarOpen && unreadCount > 0 && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-slate-900" />
            )}
          </button>
          
          {isAdmin && (
            <button
              onClick={() => setActiveTab("users")}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all group",
                activeTab === "users" 
                  ? "bg-blue-600/10 text-blue-400 font-semibold shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]" 
                  : "hover:bg-slate-800/50 hover:text-white"
              )}
            >
              <Users className={cn("w-5 h-5", activeTab === "users" ? "text-blue-400" : "group-hover:text-white")} />
              {isSidebarOpen && <span className="flex-1 text-left">Utilisateurs</span>}
            </button>
          )}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4 border-t border-slate-800/50 pt-8">
          <div className={cn("flex items-center gap-3 px-4 mb-6", !isSidebarOpen && "justify-center px-0")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white font-bold text-sm shrink-0 border border-slate-700 shadow-xl">
              {currentUser?.username?.charAt(0).toUpperCase()}
            </div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{currentUser?.username}</p>
                <p className="text-xs text-slate-500 capitalize">{currentUser?.role}</p>
              </div>
            )}
          </div>
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl group transition-colors",
              !isSidebarOpen && "justify-center px-0"
            )}
          >
            <LogOut className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            {isSidebarOpen && <span className="font-semibold">Déconnexion</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white/70 backdrop-blur-xl border-b border-slate-200 p-4 sticky top-0 z-30">
          <div className="max-w-[1600px] mx-auto flex justify-between items-center px-4">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                className="rounded-xl border-slate-200 bg-white shadow-sm hover:bg-slate-50"
              >
                <Menu className="w-5 h-5 text-slate-600" />
              </Button>
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  {activeTab === "submissions" ? (
                    <>
                      <MessageSquare className="w-4 h-4 text-blue-600" />
                      Messages Clients
                    </>
                  ) : (
                    <>
                      <Users className="w-4 h-4 text-blue-600" />
                      Comptes Utilisateurs
                    </>
                  )}
                </h2>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <span>Dashboard</span>
                  <ArrowRight className="w-2 h-2" />
                  <span className="text-blue-600">{activeTab}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-600">Système Connecté</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F8FAFC]">
          <div className="max-w-[1600px] mx-auto space-y-8">
            {activeTab === "submissions" ? (
              <div className="space-y-8 animate-in fade-in duration-500">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden group">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-slate-500">Total Messages</p>
                          <p className="text-3xl font-bold text-slate-900">{submissions.length}</p>
                        </div>
                        <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <Clock className="w-3 h-3" /> Mis à jour en temps réel
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden group">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-slate-500">Non lus</p>
                          <p className="text-3xl font-bold text-blue-600">{unreadCount}</p>
                        </div>
                        <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform relative">
                          <Mail className="w-6 h-6" />
                          {unreadCount > 0 && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
                          )}
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" /> Actions requises
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Rechercher un message, un client, un email..." 
                      className="pl-11 h-12 bg-white border-slate-200 shadow-sm rounded-xl focus:ring-blue-500/10 focus:border-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="h-12 px-6 rounded-xl bg-white border-slate-200 text-slate-600 font-semibold shadow-sm hover:bg-slate-50 shrink-0 w-full md:w-auto">
                    <Filter className="w-4 h-4 mr-2" /> 
                    Filtres avancés
                  </Button>
                </div>

                {/* Table */}
                <Card className="bg-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-slate-50/50 border-b border-slate-100">
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="w-[300px] py-5 px-6 font-bold text-slate-700">Client</TableHead>
                          <TableHead className="font-bold text-slate-700">Sujet & Aperçu</TableHead>
                          <TableHead className="font-bold text-slate-700">Réception</TableHead>
                          <TableHead className="font-bold text-slate-700">Statut</TableHead>
                          <TableHead className="text-right py-5 px-6 font-bold text-slate-700">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredSubmissions.map((sub) => (
                          <TableRow 
                            key={sub.id} 
                            className={cn(
                              "group transition-all duration-200 border-b border-slate-50 last:border-0",
                              !sub.is_read ? "bg-blue-50/30 font-medium" : "hover:bg-slate-50"
                            )}
                          >
                            <TableCell className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className={cn(
                                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm",
                                  !sub.is_read ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                                )}>
                                  {sub.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="overflow-hidden">
                                  <div className="text-slate-900 font-bold truncate">{sub.name}</div>
                                  <div className="text-xs text-slate-400 font-medium truncate">{sub.email}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="max-w-[400px]">
                              <div className="text-slate-900 font-bold truncate mb-0.5">{sub.subject}</div>
                              <div className="text-xs text-slate-500 line-clamp-1">{sub.message}</div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col text-xs font-bold">
                                <span className="text-slate-700">{new Date(sub.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</span>
                                <span className="text-slate-400 font-medium">{new Date(sub.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              {sub.is_read ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                                  <CheckCircle2 className="w-3 h-3" /> Lu
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" /> Nouveau
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="py-4 px-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button 
                                  variant="outline" 
                                  size="icon" 
                                  className="rounded-xl h-9 w-9 border-slate-200 hover:bg-white hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
                                  onClick={() => {
                                    setSelectedSubmission(sub);
                                    if (!sub.is_read) markAsRead(sub.id);
                                  }}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                {isAdmin && (
                                  <Button 
                                    variant="outline" 
                                    size="icon" 
                                    className="rounded-xl h-9 w-9 border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
                                    onClick={() => deleteSubmission(sub.id)}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  {filteredSubmissions.length === 0 && (
                    <div className="py-20 text-center">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageSquare className="w-8 h-8 text-slate-300" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Aucun message</h3>
                      <p className="text-slate-400">Votre boîte de réception est vide pour le moment.</p>
                    </div>
                  )}
                </Card>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
                <div className="lg:col-span-8">
                  <Card className="bg-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl overflow-hidden">
                    <CardHeader className="p-6 pb-0">
                      <CardTitle className="text-xl font-bold">Comptes d'accès</CardTitle>
                      <CardDescription>Gérez les identifiants autorisés à se connecter au panel.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="hover:bg-transparent border-b border-slate-100">
                              <TableHead className="font-bold text-slate-700">Utilisateur</TableHead>
                              <TableHead className="font-bold text-slate-700">Permissions</TableHead>
                              <TableHead className="text-right font-bold text-slate-700 px-0">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {users.map((user) => (
                              <TableRow key={user.id} className="hover:bg-slate-50/50 border-b border-slate-50 last:border-0">
                                <TableCell className="py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200">
                                      {user.username.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="font-bold text-slate-900">{user.username}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                    user.role === "admin" 
                                      ? "bg-purple-100 text-purple-700 ring-1 ring-purple-200" 
                                      : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                                  )}>
                                    {user.role}
                                  </span>
                                </TableCell>
                                <TableCell className="text-right px-0">
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl"
                                    onClick={() => deleteUser(user.id)}
                                    disabled={user.username === "admin"}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <Card className="bg-[#0F172A] text-white border-none shadow-2xl rounded-2xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full" />
                    <CardHeader className="relative">
                      <CardTitle className="text-xl font-bold flex items-center gap-2">
                        <UserPlus className="w-5 h-5 text-blue-400" />
                        Nouvel utilisateur
                      </CardTitle>
                      <CardDescription className="text-slate-400">Ajoutez un collaborateur à l'équipe.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 relative">
                      <form onSubmit={createUser} className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Identifiant</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <Input 
                              placeholder="ex: jean.dupont"
                              className="pl-10 h-12 bg-white/5 border-slate-800 text-white placeholder:text-slate-600 rounded-xl focus:ring-blue-500/20"
                              value={newUsername} 
                              onChange={(e) => setNewUsername(e.target.value)} 
                              required 
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Mot de passe</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <Input 
                              type="password" 
                              placeholder="••••••••"
                              className="pl-10 h-12 bg-white/5 border-slate-800 text-white placeholder:text-slate-600 rounded-xl focus:ring-blue-500/20"
                              value={newPassword} 
                              onChange={(e) => setNewPassword(e.target.value)} 
                              required 
                            />
                          </div>
                        </div>
                        <div className="pt-4">
                          <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]">
                            Créer le compte
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Message View Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={(open) => !open && setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl bg-white border-none shadow-2xl rounded-3xl p-0 overflow-hidden">
          <div className="bg-slate-900 p-8 text-white relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full" />
            <div className="relative space-y-6">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                  <Mail className="w-6 h-6" />
                </div>
                <button 
                  onClick={() => setSelectedSubmission(null)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">{selectedSubmission?.subject}</h3>
                <p className="text-slate-400 text-sm">Message reçu le {selectedSubmission && new Date(selectedSubmission.created_at).toLocaleString("fr-FR")}</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expéditeur</p>
                <p className="font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  {selectedSubmission?.name}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email de contact</p>
                <p className="font-bold text-slate-900 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  {selectedSubmission?.email}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contenu du message</p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap italic">
                "{selectedSubmission?.message}"
              </div>
            </div>

            {selectedSubmission?.image_url && (
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fichier attaché</p>
                <a 
                  href={selectedSubmission.image_url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block group relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
                >
                  <img 
                    src={selectedSubmission.image_url} 
                    alt="Pièce jointe" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-white text-slate-900 px-4 py-2 rounded-xl font-bold text-sm shadow-xl flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4" /> Voir en plein écran
                    </div>
                  </div>
                </a>
              </div>
            )}
          </div>
          
          <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
            <Button 
              variant="outline" 
              className="rounded-xl font-bold text-slate-600 border-slate-200"
              onClick={() => setSelectedSubmission(null)}
            >
              Fermer
            </Button>
            <a 
              href={`mailto:${selectedSubmission?.email}`}
              className="inline-flex items-center justify-center px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
            >
              Répondre par email
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
