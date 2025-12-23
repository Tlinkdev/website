import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Trash2, LogOut, UserPlus, Eye } from "lucide-react";

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem("admin_session");
    if (!session) {
      navigate("/admin/login");
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    const { data: subs } = await supabase.from("submissions").select("*").order("created_at", { ascending: false });
    const { data: usr } = await supabase.from("users_management").select("*");
    
    if (subs) setSubmissions(subs);
    if (usr) setUsers(usr);
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_session");
    navigate("/admin/login");
  };

  const deleteSubmission = async (id: string) => {
    const { error } = await supabase.from("submissions").delete().eq("id", id);
    if (error) toast.error("Erreur lors de la suppression");
    else {
      toast.success("Supprimé avec succès");
      fetchData();
    }
  };

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("users_management").insert([{ username: newUsername, password: newPassword }]);
    if (error) toast.error("Erreur lors de la création de l'utilisateur");
    else {
      toast.success("Utilisateur créé");
      setNewUsername("");
      setNewPassword("");
      fetchData();
    }
  };

  const deleteUser = async (id: string) => {
    const { error } = await supabase.from("users_management").delete().eq("id", id);
    if (error) toast.error("Erreur lors de la suppression");
    else {
      toast.success("Utilisateur supprimé");
      fetchData();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
          <Button variant="outline" onClick={handleLogout} className="flex gap-2">
            <LogOut size={16} /> Déconnexion
          </Button>
        </div>

        <Tabs defaultValue="submissions" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="submissions">Messages Reçus</TabsTrigger>
            <TabsTrigger value="users">Gestion Utilisateurs</TabsTrigger>
          </TabsList>

          <TabsContent value="submissions">
            <Card>
              <CardHeader>
                <CardTitle>Formulaires de contact</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Sujet</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submissions.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell>{new Date(sub.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>{sub.name}</TableCell>
                        <TableCell>{sub.email}</TableCell>
                        <TableCell>{sub.subject}</TableCell>
                        <TableCell className="max-w-xs truncate">{sub.message}</TableCell>
                        <TableCell>
                          {sub.image_url ? (
                            <a href={sub.image_url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                              <Eye size={14} /> Voir
                            </a>
                          ) : "Aucune"}
                        </TableCell>
                        <TableCell>
                          <Button variant="destructive" size="icon" onClick={() => deleteSubmission(sub.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {submissions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          Aucun message reçu.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Liste des Utilisateurs</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nom d'utilisateur</TableHead>
                        <TableHead>Rôle</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>{user.username}</TableCell>
                          <TableCell className="capitalize">{user.role}</TableCell>
                          <TableCell>
                            <Button 
                              variant="destructive" 
                              size="icon" 
                              onClick={() => deleteUser(user.id)}
                              disabled={user.username === "admin"}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ajouter un Utilisateur</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={createUser} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Nom d'utilisateur</label>
                      <Input 
                        value={newUsername} 
                        onChange={(e) => setNewUsername(e.target.value)} 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Mot de passe</label>
                      <Input 
                        type="password" 
                        value={newPassword} 
                        onChange={(e) => setNewPassword(e.target.value)} 
                        required 
                      />
                    </div>
                    <Button type="submit" className="w-full flex gap-2">
                      <UserPlus size={16} /> Créer
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
