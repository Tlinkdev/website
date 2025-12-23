import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { Lock, User, Loader2, ShieldCheck, ArrowRight } from "lucide-react";

export function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("users_management")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single();

      if (error || !data) {
        toast.error("Identifiants incorrects");
        return;
      }

      localStorage.setItem("admin_user", JSON.stringify(data));
      toast.success("Connexion réussie");
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error("Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-[#0F172A]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[1000px] grid lg:grid-cols-2 gap-0 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10">
        {/* Left Side - Info */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          
          <div className="relative z-10">
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl inline-block mb-8 border border-white/20">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/logo-tlink-D5qTB_pD-1.png"
                alt="Logo"
                className="h-8 w-auto brightness-0 invert"
              />
            </div>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Plateforme <br /> 
              <span className="text-blue-200 text-3xl">Administration Réseau</span>
            </h2>
            <p className="text-blue-100 text-lg opacity-80 max-w-sm">
              Gérez vos infrastructures, vos clients et vos communications depuis une interface centralisée et sécurisée.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="bg-blue-400/20 p-2 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-blue-300" />
              </div>
              <div>
                <p className="font-semibold text-sm">Sécurité Avancée</p>
                <p className="text-xs text-blue-200/70">Chiffrement de bout en bout et accès restreints.</p>
              </div>
            </div>
            <p className="text-sm text-blue-200/50">
              © {new Date().getFullYear()} T-Link Network • Tous droits réservés.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 lg:p-12 flex flex-col justify-center bg-white/5 backdrop-blur-sm">
          <div className="lg:hidden flex justify-center mb-8">
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/logo-tlink-D5qTB_pD-1.png"
              alt="Logo"
              className="h-10 w-auto brightness-0 invert"
            />
          </div>

          <div className="mb-10">
            <h1 className="text-2xl font-bold text-white mb-2">Bon retour parmi nous</h1>
            <p className="text-slate-400">Veuillez vous identifier pour accéder à votre espace.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Utilisateur</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                <Input
                  placeholder="votre-nom"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-12 h-14 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:ring-blue-500/20 focus:border-blue-500 transition-all rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Mot de passe</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 h-14 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:ring-blue-500/20 focus:border-blue-500 transition-all rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-2">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500/20" />
                <span>Se souvenir de moi</span>
              </label>
              <button type="button" className="text-blue-400 hover:text-blue-300 font-medium">Mot de passe oublié ?</button>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98] group" 
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Connexion <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              Besoin d'aide ? <a href="mailto:support@t-link.fr" className="text-blue-400 hover:underline">Contacter le support</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
