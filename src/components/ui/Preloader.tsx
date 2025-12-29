import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname);

  // Initial Load
  useEffect(() => {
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
  }, []);

  // Handle route changes
  useEffect(() => {
    if (location.pathname !== lastPath) {
      setLastPath(location.pathname);
      
      let showTimer: ReturnType<typeof setTimeout>;
      let safetyTimer: ReturnType<typeof setTimeout>;

      const handlePageReady = () => {
        if (showTimer) clearTimeout(showTimer);
        setLoading(false);
      };

      // Register listener immediately to catch fast events
      window.addEventListener('page-ready', handlePageReady);

      // Delay showing the loader to avoid flicker for fast-loading pages
      showTimer = setTimeout(() => {
        setShouldRender(true);
        setLoading(true);
      }, 10);

      // Fallback safety timeout if event never fires
      safetyTimer = setTimeout(() => {
        setLoading(false);
      }, 3000);

      return () => {
        window.removeEventListener('page-ready', handlePageReady);
        if (showTimer) clearTimeout(showTimer);
        if (safetyTimer) clearTimeout(safetyTimer);
      };
    }
  }, [location.pathname, lastPath]);

  // Handle animation out
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!shouldRender) return null;

    return (
      <div
        className={cn(
          "fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-500 ease-in-out",
          !loading ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="flex flex-col items-center gap-4">
          <img
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/logo-tlink-D5qTB_pD-1.png"
            alt="T-Link Logo"
            className="h-20 w-auto animate-pulse"
          />
        </div>
      </div>
    );
};
