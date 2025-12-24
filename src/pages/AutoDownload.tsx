import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Download, Loader2, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AutoDownload() {
  const [countdown, setCountdown] = useState(3);
  const [downloaded, setDownloaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (!downloaded) {
      triggerDownload();
    }
  }, [countdown, downloaded]);

  const triggerDownload = () => {
    setDownloaded(true);
    const link = document.createElement("a");
    link.href = "/brochure-tlink.txt";
    link.download = "brochure-tlink.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="max-w-md w-full mx-4 p-8 bg-white rounded-3xl shadow-xl border border-slate-100 text-center">
          {!downloaded ? (
            <>
              <div className="relative w-24 h-24 mx-auto mb-6">
                <Loader2 className="w-full h-full text-primary animate-spin opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-primary">
                  {countdown}
                </div>
              </div>
              <h1 className="text-2xl font-bold mb-2">Préparation du téléchargement</h1>
              <p className="text-muted-foreground mb-8">
                Votre document sera prêt dans quelques instants...
              </p>
            </>
          ) : (
            <>
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                <CheckCircle2 size={48} />
              </div>
              <h1 className="text-2xl font-bold mb-2">Téléchargement lancé !</h1>
              <p className="text-muted-foreground mb-8">
                Si le téléchargement n'a pas démarré, cliquez sur le bouton ci-dessous.
              </p>
              <Button onClick={triggerDownload} variant="outline" className="w-full mb-4">
                <Download className="w-4 h-4 mr-2" />
                Réessayer le téléchargement
              </Button>
            </>
          )}
          
          <Button onClick={() => navigate("/")} variant="ghost" className="w-full">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    </Layout>
  );
}
