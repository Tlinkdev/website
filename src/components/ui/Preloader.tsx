import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const location = useLocation();
  const lastPathRef = useRef(location.pathname);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const isLandingPage = location.pathname === '/pub';

  useLayoutEffect(() => {
    const staticPreloader = document.getElementById('preloader');
    if (staticPreloader) {
      staticPreloader.style.display = 'none';
    }
  }, []);

  useEffect(() => {
    if (isLandingPage) {
      setLoading(false);
      setShouldRender(false);
      return;
    }

    const handleLoad = () => setLoading(false);
    const timeout = setTimeout(handleLoad, isMobile ? 800 : 400);

    if (document.readyState === 'complete') {
      clearTimeout(timeout);
      setTimeout(handleLoad, isMobile ? 150 : 50);
    }

    return () => clearTimeout(timeout);
  }, [isLandingPage, isMobile]);

  useEffect(() => {
    if (isLandingPage) return;
    if (location.pathname === lastPathRef.current) return;
    
    lastPathRef.current = location.pathname;
    setShouldRender(true);
    setLoading(true);

    const safetyTimer = setTimeout(() => setLoading(false), isMobile ? 1200 : 800);
    return () => clearTimeout(safetyTimer);
  }, [location.pathname, isLandingPage, isMobile]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setShouldRender(false), 200);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!shouldRender) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#001B3D] transition-opacity duration-200",
        !loading ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
      style={{ contain: 'strict' }}
    >
      <div className="text-center" style={{ width: '48px', height: '72px' }}>
        <div 
          className="w-10 h-10 border-[3px] border-[#006BE6]/20 border-t-[#006BE6] rounded-full mx-auto mb-3 animate-spin"
          style={{ minWidth: '40px', minHeight: '40px' }}
        />
        <span className="text-white/40 text-xs tracking-widest uppercase">...</span>
      </div>
    </div>
  );
};
