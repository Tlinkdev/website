import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const location = useLocation();
  const lastPathRef = useRef(location.pathname);
  const isMobile = useIsMobile();

  const isLandingPage = location.pathname === '/pub';
  
  const INITIAL_DELAY = isMobile ? 200 : 100;
  const MAX_TIMEOUT = isMobile ? 1500 : 800;
  const FADE_DURATION = isMobile ? 300 : 400;
  const ROUTE_SAFETY_TIMEOUT = isMobile ? 2000 : 1500;

  useEffect(() => {
    if (isLandingPage) {
      setLoading(false);
      setShouldRender(false);
      return;
    }

    const handleLoad = () => setLoading(false);

    if (document.readyState === 'complete') {
      const timeout = setTimeout(handleLoad, INITIAL_DELAY);
      return () => clearTimeout(timeout);
    } else {
      window.addEventListener('load', handleLoad);
      const timeout = setTimeout(handleLoad, MAX_TIMEOUT);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timeout);
      };
    }
  }, [isLandingPage, INITIAL_DELAY, MAX_TIMEOUT]);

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

    safetyTimer = setTimeout(() => setLoading(false), ROUTE_SAFETY_TIMEOUT);

    return () => {
      window.removeEventListener('page-ready', handlePageReady);
      if (showTimer) clearTimeout(showTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [location.pathname, isLandingPage, ROUTE_SAFETY_TIMEOUT]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setShouldRender(false), FADE_DURATION);
      return () => clearTimeout(timer);
    }
  }, [loading, FADE_DURATION]);

  if (!shouldRender) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#001B3D]",
        isMobile ? "transition-opacity duration-200" : "transition-opacity duration-300",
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
