import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import Security from "./pages/Security";
import Sante from "./pages/Sante";
import Mobile from "./pages/Mobile";
import Contact from "./pages/Contact";
import Index from "./pages/Index";
import Offres from "./pages/Offres";
import TelephonieOverview from "./pages/TelephonieOverview";
import VoipSip from "./pages/VoipSip";
import CentreAppel from "./pages/CentreAppel";
import TelephonieHebergee from "./pages/TelephonieHebergee";
import TelephonieUnifiee from "./pages/TelephonieUnifiee";
import Xdsl from "./pages/Xdsl";
import Fibre from "./pages/Fibre";
import SolutionFibre from "./pages/SolutionFibre";
import SolutionWifi from "./pages/SolutionWifi";
import SolutionStudio from "./pages/SolutionStudio";
import Supervision from "./pages/Supervision";
import Solutions from "./pages/Solutions";
import Vpn from "./pages/Vpn";
import PbxStandard from "./pages/PbxStandard";
import Formation from "./pages/Formation";
import Audit from "./pages/Audit";
import NotFound from "./pages/NotFound";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";
import RelationClient from "./pages/RelationClient";
import Societe from "./pages/Societe";
import Partenaires from "./pages/Partenaires";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { CookieConsent } from "./components/layout/CookieConsent";

const queryClient = new QueryClient();

const PlaceholderPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Page en cours de construction</h1>
      <p className="text-slate-600">Cette page sera bientôt disponible.</p>
      <a href="/" className="mt-8 inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
        Retour à l'accueil
      </a>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CookieConsent />
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Offres */}
          <Route path="/offres" element={<Offres />} />
          <Route path="/offres/telephonie" element={<TelephonieOverview />} />
          <Route path="/offres/telephonie/voip-sip" element={<VoipSip />} />
          <Route path="/offres/telephonie/hebergee" element={<TelephonieHebergee />} />
          <Route path="/offres/telephonie/unifiee" element={<TelephonieUnifiee />} />
          <Route path="/offres/internet" element={<PlaceholderPage />} />
          <Route path="/offres/internet/xdsl" element={<Xdsl />} />
          <Route path="/offres/internet/fibre" element={<Fibre />} />
          <Route path="/offres/internet/vpn" element={<Vpn />} />
          <Route path="/offres/equipements" element={<PlaceholderPage />} />
          <Route path="/offres/equipements/pbx-standard" element={<PbxStandard />} />
          <Route path="/offres/equipements/centre-appel" element={<CentreAppel />} />
          <Route path="/offres/equipements/sante" element={<Sante />} />
          <Route path="/offres/equipements/securite" element={<Security />} />
          <Route path="/offres/mobile" element={<Mobile />} />
          
          {/* Solutions */}
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/fibre" element={<SolutionFibre />} />
          <Route path="/solutions/wifi" element={<SolutionWifi />} />
          <Route path="/solutions/studio-musical" element={<SolutionStudio />} />
          <Route path="/solutions/supervision" element={<Supervision />} />
          
          {/* Other pages */}
            <Route path="/audit" element={<Audit />} />
            <Route path="/relation-clients" element={<RelationClient />} />
            <Route path="/t-link" element={<PlaceholderPage />} />
            <Route path="/t-link/societe" element={<Societe />} />
          <Route path="/t-link/partenaires" element={<Partenaires />} />
          <Route path="/t-link/engagements" element={<PlaceholderPage />} />
          <Route path="/formation" element={<Formation />} />
          <Route path="/support" element={<PlaceholderPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
          
          {/* Admin */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
