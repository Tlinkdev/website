import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const location = useLocation();
  const lastPathRef = useRef(location.pathname);

  const isLandingPage = location.pathname === '/pub';

  useEffect(() => {
    if (isLandingPage) {
      setLoading(false);
      setShouldRender(false);
      return;
    }

    const handleLoad = () => setLoading(false);

    if (document.readyState === 'complete') {
      const timeout = setTimeout(handleLoad, 300);
      return () => clearTimeout(timeout);
    } else {
      window.addEventListener('load', handleLoad);
      const timeout = setTimeout(handleLoad, 1500);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timeout);
      };
    }
  }, [isLandingPage]);

  useEffect(() => {
    if (isLandingPage) return;
    if (location.pathname === lastPathRef.current) return;
    
    lastPathRef.current = location.pathname;
    
    let showTimer: ReturnType<typeof setTimeout>;
    let safetyTimer: ReturnType<typeof setTimeout>;

    const handlePageReady = () => {
      if (showTimer) clearTimeout(showTimer);
      setLoading(false);
    };

    window.addEventListener('page-ready', handlePageReady);

    showTimer = setTimeout(() => {
      setShouldRender(true);
      setLoading(true);
    }, 20);

    safetyTimer = setTimeout(() => setLoading(false), 2500);

    return () => {
      window.removeEventListener('page-ready', handlePageReady);
      if (showTimer) clearTimeout(showTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [location.pathname, isLandingPage]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setShouldRender(false), 400);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!shouldRender) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#001B3D] transition-opacity duration-300",
        !loading ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="text-center">
        <div className="w-12 h-12 border-3 border-[#006BE6]/20 border-t-[#006BE6] rounded-full mx-auto mb-4 animate-spin" />
        <span className="text-white/40 text-xs tracking-widest uppercase">Chargement...</span>
      </div>
    </div>
  );
};
