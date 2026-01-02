import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';

import logo from "@/assets/logo-tlink.png";

const LOGO_URL = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=8000&height=8000&resize=contain";

export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const location = useLocation();
  const lastPathRef = useRef(location.pathname);

  // Skip preloader for /pub page (landing page for ads)
  const isLandingPage = location.pathname === '/pub';

  // Initial Load
  useEffect(() => {
    if (isLandingPage) {
      setLoading(false);
      setShouldRender(false);
      return;
    }

    const handleLoad = () => {
      setLoading(false);
    };

    if (document.readyState === 'complete') {
      const timeout = setTimeout(handleLoad, 500);
      return () => clearTimeout(timeout);
    } else {
      window.addEventListener('load', handleLoad);
      const timeout = setTimeout(handleLoad, 2000);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timeout);
      };
    }
  }, [isLandingPage]);

  // Handle route changes
  useEffect(() => {
    // Skip for landing page
    if (isLandingPage) return;
    
    // Only trigger if path actually changed
    if (location.pathname === lastPathRef.current) return;
    
    // Update ref immediately
    lastPathRef.current = location.pathname;
    
    let showTimer: ReturnType<typeof setTimeout>;
    let safetyTimer: ReturnType<typeof setTimeout>;

    const handlePageReady = () => {
      if (showTimer) clearTimeout(showTimer);
      setLoading(false);
    };

    // Register listener immediately
    window.addEventListener('page-ready', handlePageReady);

    // Show loader after a tiny delay to avoid flicker for instant transitions
    showTimer = setTimeout(() => {
      setShouldRender(true);
      setLoading(true);
    }, 20);

    // Fallback safety timeout if event never fires
    // Increased to 4s to be safe but ensured it always runs
    safetyTimer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      window.removeEventListener('page-ready', handlePageReady);
      if (showTimer) clearTimeout(showTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [location.pathname]);

  // Handle animation out
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!shouldRender) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#001B3D] transition-opacity duration-500 ease-in-out",
        !loading ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="relative flex flex-col items-center gap-8">
        <div className="relative">
          {/* Animated rings */}
          <div className="absolute -inset-4 rounded-full border-2 border-[#006BE6]/20 animate-[spin_3s_linear_infinite]" />
          <div className="absolute -inset-4 rounded-full border-t-2 border-[#006BE6] animate-[spin_1.5s_ease-in-out_infinite]" />
          
              <img
                src={LOGO_URL}
                alt="T-Link Logo"
                className="h-24 w-auto relative z-10 brightness-0 invert"
              />
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <div className="h-1 w-48 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#006BE6] animate-loading w-full origin-left" />
          </div>
          <span className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase">Chargement...</span>
        </div>
      </div>
    </div>
  );
};
