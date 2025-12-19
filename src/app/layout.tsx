import type { Metadata } from "next";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "T-Link Network | Expert Architecte Réseau & Infrastructure IT",
  description: "Solutions d'architecture réseau innovantes, sécurisées et performantes pour les entreprises. Expertise en déploiement, audit et optimisation d'infrastructure IT.",
  keywords: ["Architecte Réseau", "Infrastructure IT", "Réseau Entreprise", "Sécurité Informatique", "T-Link Network", "Audit Réseau"],
  authors: [{ name: "T-Link Network" }],
  openGraph: {
    title: "T-Link Network | Expert Architecte Réseau & Infrastructure IT",
    description: "Solutions d'architecture réseau innovantes et performantes.",
    url: "https://tlink-network.com",
    siteName: "T-Link Network",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "T-Link Network | Architecte Réseau",
    description: "Solutions d'infrastructure IT innovantes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className="antialiased selection:bg-primary/30 selection:text-primary">
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="b1e7e534-7b32-4e3d-af17-4697e8bd551c"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "T-Link Network", "version": "1.0.0"}'
        />
        <div className="mesh-gradient min-h-screen">
          {children}
        </div>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
