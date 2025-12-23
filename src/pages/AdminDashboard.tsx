import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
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
  UserPlus, 
  Eye, 
  Search, 
  Users, 
  MessageSquare, 
  ShieldAlert,
  Calendar,
  Filter,
  Menu,
  MoreVertical,
  CheckCircle2,
  Mail,
  User,
  Info,
  X,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UserSession {
  id: string;
  username: string;
  role: string;
}

interface Submission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  image_url: string | null;
  is_read: boolean;
  created_at: string;
}

export function AdminDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState<Submission[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("submissions");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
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
    try {
      const user = JSON.parse(session);
      setCurrentUser(user);
    } catch (e) {
      navigate("/admin/login");
    }
    fetchData();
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

  const handleLogout = () => {
    localStorage.removeItem("admin_user");
    navigate("/admin/login");
  };

  const toggleReadStatus = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("submissions")
      .update({ is_read: !currentStatus })
      .eq("id", id);
    
    if (error) {
      toast.error("Erreur lors de la mise à jour");
    } else {
      setSubmissions(prev => prev.map(sub => 
        sub.id === id ? { ...sub, is_read: !currentStatus } : sub
      ));
      if (selectedSubmission?.id === id) {
        setSelectedSubmission(prev => prev ? { ...prev, is_read: !currentStatus } : null);
      }
    }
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
      if (selectedSubmission?.id === id) setSelectedSubmission(null);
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

  const renderSidebar = (isMobile = false) => {
    const isOpen = isMobile ? true : isSidebarOpen;
    return (
      <div className="flex flex-col h-full">
        <div className="p-6">
          <div className={cn("flex items-center gap-2 font-bold text-xl text-primary", !isOpen && "justify-center")}>
            <ShieldAlert className="w-8 h-8" />
            {isOpen && <span>Panel Admin</span>}
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <button
            onClick={() => {
              setActiveTab("submissions");
              if (isMobile) setIsMobileMenuOpen(false);
            }}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              activeTab === "submissions" 
                ? "bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20" 
                : "text-slate-500 hover:bg-slate-100",
              !isOpen && "justify-center px-2"
            )}
          >
            <MessageSquare className="w-5 h-5 shrink-0" />
            {isOpen && (
              <>
                <span>Messages</span>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {unreadCount}
                  </Badge>
                )}
              </>
            )}
            {!isOpen && unreadCount > 0 && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
          
          {isAdmin && (
            <button
              onClick={() => {
                setActiveTab("users");
                if (isMobile) setIsMobileMenuOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeTab === "users" 
                  ? "bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20" 
                  : "text-slate-500 hover:bg-slate-100",
                !isOpen && "justify-center px-2"
              )}
            >
              <Users className="w-5 h-5 shrink-0" />
              {isOpen && <span>Utilisateurs</span>}
            </button>
          )}
        </nav>

        <div className="p-4 mt-auto">
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl px-4",
              isOpen ? "justify-start" : "justify-center px-2"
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
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <ShieldAlert className="w-6 h-6" />
          <span>Panel Admin</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </header>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-72 bg-white z-50 transition-transform duration-300 transform md:hidden translate-x-0">
            {renderSidebar(true)}
          </aside>
        </>
      )}

      {/* Desktop Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 hidden md:block sticky top-0 h-screen",
        isSidebarOpen ? "w-72" : "w-20"
      )}>
        {renderSidebar(false)}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 sticky top-0 z-30 hidden md:block">
          <div className="flex justify-between items-center max-w-[1600px] mx-auto">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden md:flex">
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-slate-900 capitalize">
                {activeTab === "submissions" ? "Gestion des Messages" : "Gestion des Utilisateurs"}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">{currentUser?.username}</p>
                <p className="text-xs text-slate-500 font-medium capitalize">{currentUser?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 uppercase">
                {currentUser?.username?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-[1600px] mx-auto w-full space-y-6">
          {activeTab === "submissions" ? (
            <>
              {/* Stats Summary */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-none shadow-sm bg-white">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] md:text-xs font-medium text-slate-500 uppercase tracking-wider truncate">Total</p>
                      <p className="text-lg md:text-xl font-bold text-slate-900">{submissions.length}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm bg-white">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] md:text-xs font-medium text-slate-500 uppercase tracking-wider truncate">Non lus</p>
                      <p className="text-lg md:text-xl font-bold text-slate-900">{unreadCount}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm bg-white hidden md:block">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider truncate">Traités</p>
                      <p className="text-xl font-bold text-slate-900">{submissions.filter(s => s.is_read).length}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm bg-white hidden md:block">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider truncate">Aujourd'hui</p>
                      <p className="text-xl font-bold text-slate-900">
                        {submissions.filter(s => new Date(s.created_at).toDateString() === new Date().toDateString()).length}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Controls */}
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Rechercher un message..." 
                    className="pl-10 h-11 border-slate-200 bg-white shadow-sm rounded-xl"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <Button variant="outline" className="h-11 bg-white flex-1 md:flex-none gap-2 rounded-xl" onClick={fetchData}>
                    Actualiser
                  </Button>
                </div>
              </div>

              {/* Table / List */}
              <Card className="border-none shadow-sm overflow-hidden bg-white rounded-2xl">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-slate-50/50">
                      <TableRow>
                        <TableHead className="w-12"></TableHead>
                        <TableHead className="font-bold text-slate-700">Contact</TableHead>
                        <TableHead className="font-bold text-slate-700 hidden lg:table-cell">Sujet</TableHead>
                        <TableHead className="font-bold text-slate-700">Aperçu</TableHead>
                        <TableHead className="font-bold text-slate-700">Date</TableHead>
                        <TableHead className="text-right font-bold text-slate-700">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSubmissions.map((sub) => (
                        <TableRow 
                          key={sub.id} 
                          className={cn(
                            "group cursor-pointer transition-colors",
                            !sub.is_read ? "bg-primary/[0.02] font-medium" : "hover:bg-slate-50"
                          )}
                          onClick={() => setSelectedSubmission(sub)}
                        >
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <div 
                              className={cn(
                                "w-2.5 h-2.5 rounded-full mx-auto",
                                !sub.is_read ? "bg-primary animate-pulse" : "bg-slate-200"
                              )} 
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col min-w-[120px]">
                              <span className="font-bold text-slate-900 line-clamp-1">{sub.name}</span>
                              <span className="text-xs text-slate-500 line-clamp-1">{sub.email}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell max-w-[200px]">
                            <span className="text-slate-700 truncate block">{sub.subject}</span>
                          </TableCell>
                          <TableCell className="max-w-[300px]">
                            <span className="text-slate-500 truncate block text-sm">{sub.message}</span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className="text-sm text-slate-500">{new Date(sub.created_at).toLocaleDateString()}</span>
                          </TableCell>
                          <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-full">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48 rounded-xl p-1 shadow-xl border-slate-200">
                                <DropdownMenuItem onClick={() => setSelectedSubmission(sub)} className="flex gap-2 rounded-lg py-2 cursor-pointer">
                                  <Eye className="w-4 h-4 text-slate-500" /> Voir les détails
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => toggleReadStatus(sub.id, sub.is_read)} className="flex gap-2 rounded-lg py-2 cursor-pointer">
                                  {sub.is_read ? (
                                    <>
                                      <Mail className="w-4 h-4 text-slate-500" /> Marquer non lu
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle2 className="w-4 h-4 text-green-500" /> Marquer lu
                                    </>
                                  )}
                                </DropdownMenuItem>
                                {isAdmin && (
                                  <>
                                    <div className="h-px bg-slate-100 my-1" />
                                    <DropdownMenuItem 
                                      onClick={() => deleteSubmission(sub.id)}
                                      className="flex gap-2 text-red-600 rounded-lg py-2 focus:bg-red-50 focus:text-red-700 cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" /> Supprimer
                                    </DropdownMenuItem>
                                  </>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredSubmissions.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-20 text-slate-400">
                            Aucun message trouvé.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 border-none shadow-sm bg-white h-fit">
                <CardHeader>
                  <CardTitle>Utilisateurs</CardTitle>
                </CardHeader>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Utilisateur</TableHead>
                        <TableHead>Rôle</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-bold">{user.username}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="icon" 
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
              </Card>

              <Card className="border-none shadow-sm bg-white h-fit">
                <CardHeader>
                  <CardTitle>Créer un accès</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={createUser} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold">Identifiant</label>
                      <Input value={newUsername} onChange={(e) => setNewUsername(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold">Mot de passe</label>
                      <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                    </div>
                    <Button type="submit" className="w-full">
                      Créer l'utilisateur
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* Manual Modal for Details to avoid Dialog hook issues */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in duration-200">
            <div className="bg-primary p-6 md:p-8 text-white relative">
              <div className="flex justify-between items-start mb-6">
                <Badge variant="secondary" className="bg-white/20 text-white border-none">
                  Message #{selectedSubmission.id.slice(0, 8)}
                </Badge>
                <button 
                  onClick={() => setSelectedSubmission(null)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-2">{selectedSubmission.subject}</h2>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <Calendar className="w-4 h-4" />
                {new Date(selectedSubmission.created_at).toLocaleDateString()}
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Expéditeur</p>
                  <p className="text-slate-900 font-bold flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" /> {selectedSubmission.name}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                  <a href={`mailto:${selectedSubmission.email}`} className="text-primary font-bold flex items-center gap-2 hover:underline break-all">
                    <Mail className="w-4 h-4" /> {selectedSubmission.email}
                  </a>
                </div>
              </div>
              <div className="h-px bg-slate-100" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4" /> Message
                </p>
                <div className="bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedSubmission.message}
                </div>
              </div>
              {selectedSubmission.image_url && (
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Pièce jointe</p>
                  <a href={selectedSubmission.image_url} target="_blank" rel="noreferrer" className="block rounded-2xl overflow-hidden border border-slate-200">
                    <img src={selectedSubmission.image_url} alt="Pièce jointe" className="w-full h-auto object-cover" />
                  </a>
                </div>
              )}
            </div>

            <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <Button variant="outline" onClick={() => setSelectedSubmission(null)} className="rounded-xl px-6">
                Fermer
              </Button>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => toggleReadStatus(selectedSubmission.id, selectedSubmission.is_read)}
                  className="rounded-xl"
                >
                  {selectedSubmission.is_read ? "Marquer non lu" : "Marquer lu"}
                </Button>
                {isAdmin && (
                  <Button 
                    variant="destructive" 
                    className="rounded-xl"
                    onClick={() => {
                      if (window.confirm("Supprimer ce message ?")) {
                        deleteSubmission(selectedSubmission.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
