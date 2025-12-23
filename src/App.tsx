import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Security } from "./pages/Security";
import { Sante } from "./pages/Sante";
import { Mobile } from "./pages/Mobile";
import { Contact } from "./pages/Contact";
import Index from "./pages/Index";
import Offres from "./pages/Offres";
import TelephonieOverview from "./pages/TelephonieOverview";
import VoipSip from "./pages/VoipSip";
import CentreAppel from "./pages/CentreAppel";
import TelephonieHebergee from "./pages/TelephonieHebergee";
import TelephonieUnifiee from "./pages/TelephonieUnifiee";
import Xdsl from "./pages/Xdsl";
import Fibre from "./pages/Fibre";
import Vpn from "./pages/Vpn";
import PbxStandard from "./pages/PbxStandard";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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
          <Route path="/solutions" element={<PlaceholderPage />} />
          <Route path="/solutions/fibre" element={<PlaceholderPage />} />
          <Route path="/solutions/wifi" element={<PlaceholderPage />} />
          <Route path="/solutions/studio-musical" element={<PlaceholderPage />} />
          <Route path="/solutions/supervision" element={<PlaceholderPage />} />
          
          {/* Other pages */}
          <Route path="/audit" element={<PlaceholderPage />} />
          <Route path="/relation-clients" element={<PlaceholderPage />} />
          <Route path="/t-link" element={<PlaceholderPage />} />
          <Route path="/t-link/societe" element={<PlaceholderPage />} />
          <Route path="/t-link/partenaires" element={<PlaceholderPage />} />
          <Route path="/t-link/engagements" element={<PlaceholderPage />} />
          <Route path="/formation" element={<PlaceholderPage />} />
          <Route path="/support" element={<PlaceholderPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            <Route path="/mentions-legales" element={<PlaceholderPage />} />

          <Route path="/politique-confidentialite" element={<PlaceholderPage />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
