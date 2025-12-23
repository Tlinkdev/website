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
  LayoutDashboard,
  Menu,
  X,
  ShieldAlert,
  Calendar,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UserSession {
  id: string;
  username: string;
  role: string;
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("submissions");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  
  // New User Form State
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem("admin_session");
    if (!session) {
      navigate("/admin/login");
      return;
    }
    const user = JSON.parse(session);
    setCurrentUser(user);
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
    localStorage.removeItem("admin_session");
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
      role: "user" // Only 'user' role can be created from UI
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

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 fixed md:relative z-50 h-full",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
              <ShieldAlert className="w-8 h-8" />
              <span>AdminPanel</span>
            </div>
          ) : (
            <ShieldAlert className="w-8 h-8 text-blue-600 mx-auto" />
          )}
        </div>

        <nav className="mt-6 px-4 space-y-2">
          <button
            onClick={() => setActiveTab("submissions")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              activeTab === "submissions" 
                ? "bg-blue-50 text-blue-600 font-semibold" 
                : "text-slate-500 hover:bg-slate-50"
            )}
          >
            <MessageSquare className="w-5 h-5" />
            {isSidebarOpen && <span>Messages</span>}
          </button>
          
          {isAdmin && (
            <button
              onClick={() => setActiveTab("users")}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeTab === "users" 
                  ? "bg-blue-50 text-blue-600 font-semibold" 
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              <Users className="w-5 h-5" />
              {isSidebarOpen && <span>Utilisateurs</span>}
            </button>
          )}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4">
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl",
              !isSidebarOpen && "justify-center px-0"
            )}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Déconnexion</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-slate-200 p-4 sticky top-0 z-40 backdrop-blur-md bg-white/80">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:flex hidden">
                <Menu className="w-5 h-5" />
              </Button>
              <h2 className="text-xl font-bold text-slate-800 capitalize">
                {activeTab === "submissions" ? "Gestion des Messages" : "Gestion des Utilisateurs"}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{currentUser?.username}</p>
                <p className="text-xs text-slate-500 capitalize">{currentUser?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                {currentUser?.username?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === "submissions" ? (
            <div className="space-y-6">
              {/* Stats & Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white shadow-sm border-slate-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <MessageSquare className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-medium">Total Messages</p>
                        <p className="text-2xl font-bold text-slate-900">{submissions.length}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white shadow-sm border-slate-200 md:col-span-2">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input 
                        placeholder="Rechercher par nom, email ou sujet..." 
                        className="pl-10 h-11 border-slate-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" className="h-11 flex gap-2">
                      <Filter className="w-4 h-4" /> Filtrer
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Submissions Table */}
              <Card className="shadow-sm border-slate-200 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="font-bold text-slate-700">Auteur</TableHead>
                      <TableHead className="font-bold text-slate-700">Sujet / Message</TableHead>
                      <TableHead className="font-bold text-slate-700">Date</TableHead>
                      <TableHead className="font-bold text-slate-700">Fichier</TableHead>
                      <TableHead className="text-right font-bold text-slate-700">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((sub) => (
                      <TableRow key={sub.id} className="hover:bg-slate-50 transition-colors">
                        <TableCell>
                          <div className="font-bold text-slate-900">{sub.name}</div>
                          <div className="text-xs text-slate-500">{sub.email}</div>
                        </TableCell>
                        <TableCell className="max-w-md">
                          <div className="font-semibold text-slate-800 truncate">{sub.subject}</div>
                          <div className="text-xs text-slate-500 line-clamp-1">{sub.message}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Calendar className="w-3 h-3" />
                            <span className="text-sm">{new Date(sub.created_at).toLocaleDateString()}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {sub.image_url ? (
                            <a 
                              href={sub.image_url} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100 transition-colors"
                            >
                              <Eye className="w-3 h-3" /> Voir image
                            </a>
                          ) : (
                            <span className="text-slate-400 text-xs">Aucun</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-red-500 hover:text-red-600 hover:bg-red-50 disabled:opacity-30"
                            onClick={() => deleteSubmission(sub.id)}
                            disabled={!isAdmin}
                            title={!isAdmin ? "Réservé aux admins" : ""}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredSubmissions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-12">
                          <div className="flex flex-col items-center gap-2 text-slate-400">
                            <MessageSquare className="w-8 h-8 opacity-20" />
                            <p>Aucun message trouvé.</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="md:col-span-2 shadow-sm border-slate-200">
                <CardHeader>
                  <CardTitle className="text-xl">Utilisateurs</CardTitle>
                  <CardDescription>Liste de tous les comptes ayant accès au panel.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader className="bg-slate-50">
                      <TableRow>
                        <TableHead className="font-bold">Identifiant</TableHead>
                        <TableHead className="font-bold">Rôle</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id} className="hover:bg-slate-50">
                          <TableCell>
                            <div className="flex items-center gap-2 font-bold text-slate-900">
                              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs">
                                {user.username.charAt(0).toUpperCase()}
                              </div>
                              {user.username}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={cn(
                              "px-2.5 py-0.5 rounded-full text-xs font-bold capitalize",
                              user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-600"
                            )}>
                              {user.role}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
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
                </CardContent>
              </Card>

              <Card className="shadow-sm border-slate-200 h-fit bg-white/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl">Nouveau compte</CardTitle>
                  <CardDescription>Les nouveaux comptes seront limités au rôle "utilisateur" (lecture seule).</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={createUser} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Utilisateur</label>
                      <Input 
                        placeholder="nom d'utilisateur"
                        className="h-11 border-slate-200 focus:ring-blue-500"
                        value={newUsername} 
                        onChange={(e) => setNewUsername(e.target.value)} 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Mot de passe</label>
                      <Input 
                        type="password" 
                        placeholder="••••••••"
                        className="h-11 border-slate-200 focus:ring-blue-500"
                        value={newPassword} 
                        onChange={(e) => setNewPassword(e.target.value)} 
                        required 
                      />
                    </div>
                    <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 font-bold shadow-lg shadow-blue-100 mt-2">
                      <UserPlus className="w-4 h-4 mr-2" /> Créer le compte
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
