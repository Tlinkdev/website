import { ReactNode, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    // Small delay to ensure the page content has started rendering
    // and that the Preloader has had time to attach its listener
    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('page-ready'));
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]); // Re-run when pathname changes

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};
