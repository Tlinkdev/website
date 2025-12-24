import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X, Phone, Globe, Laptop, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    {
      title: t('nav.offers'),
      href: "/offres",
      submenu: [
        {
          title: "Téléphonie",
          icon: <Phone className="h-4 w-4" />,
          items: [
            { label: "Fixe VoIP / SIP", href: "/offres/telephonie/voip-sip" },
            { label: "Téléphonie hébergée", href: "/offres/telephonie/hebergee" },
            { label: "Téléphonie unifiée", href: "/offres/telephonie/unifiee" },
          ],
        },
        {
          title: "Internet",
          icon: <Globe className="h-4 w-4" />,
          items: [
            { label: "xDSL", href: "/offres/internet/xdsl" },
            { label: "Fibre", href: "/offres/internet/fibre" },
            { label: "VPN", href: "/offres/internet/vpn" },
          ],
        },
        {
          title: "Équipements",
          icon: <Laptop className="h-4 w-4" />,
          items: [
            { label: "PBX – Standard", href: "/offres/equipements/pbx-standard" },
            { label: "Centre d'appel", href: "/offres/equipements/centre-appel" },
            { label: "Santé", href: "/offres/equipements/sante" },
            { label: "Sécurité", href: "/offres/equipements/securite" },
          ],
        },
        { title: "Mobile", href: "/offres/mobile", icon: <Phone className="h-4 w-4" /> },
      ],
    },
    {
      title: t('nav.solutions'),
      href: "/solutions",
      submenu: [
        { label: "Fibre", href: "/solutions/fibre" },
        { label: "WiFi", href: "/solutions/wifi" },
        { label: "Studio musical", href: "/solutions/studio-musical" },
        { label: "Supervision", href: "/solutions/supervision" },
      ],
    },
    { title: t('nav.audit'), href: "/audit" },
    {
      title: "T-Link",
      href: "/t-link",
      submenu: [
        { label: "La société", href: "/t-link/societe" },
        { label: "Engagements et valeurs", href: "/t-link/engagements" },
      ],
    },
    { title: t('nav.formation'), href: "/formation" },
    { title: "Support", href: "https://support.tlinkoperateur.com/support/" },
    { title: t('nav.contact'), href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center",
        isScrolled 
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-800" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={isScrolled 
                  ? "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-1766144646278.png?width=8000&height=8000&resize=contain"
                  : "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/logo-tlink-D5qTB_pD-1.png"
                }
                alt="T-Link Télécom"
                className={cn(
                  "h-10 md:h-12 w-auto transition-all duration-300",
                  !isScrolled && "brightness-0 invert"
                )}
              />
            </Link>

          {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <div key={idx} className="relative group h-20 flex items-center">
                  {link.submenu ? (
                    <>
                      <Link
                        to={link.href}
                        className={cn(
                          "flex items-center gap-1 px-3 py-2.5 rounded-xl font-medium text-[13px] xl:text-[14px] transition-all duration-300",
                          isScrolled ? "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary" : "text-white hover:bg-white/10"
                        )}
                      >
                        {link.title}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                      </Link>

                    {/* Dropdown Menu */}
                      <div className="absolute top-[100%] left-0 w-[260px] opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 pt-2">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 py-3">
                            {link.submenu.map((sub, sIdx) => (
                            <div key={sIdx} className="relative group/sub">
                              {"items" in sub ? (
                                <>
                                    <Link 
                                      to="/offres/telephonie"
                                      className="flex items-center justify-between px-5 py-3 text-[14px] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors"
                                      onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                      <span className="flex items-center gap-3">
                                        {sub.icon && <span className="text-slate-400 group-hover/sub:text-primary transition-colors">{sub.icon}</span>}
                                        {sub.title}
                                      </span>
                                      <ChevronRight className="h-4 w-4 opacity-30 group-hover/sub:opacity-100 transition-opacity" />
                                    </Link>
                                  {/* Sub-submenu */}
                                  <div className="absolute left-full top-0 w-[240px] opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible -translate-x-2 group-hover/sub:translate-x-0 transition-all duration-300 pl-2">
                                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 py-2 overflow-hidden">
                                      {sub.items.map((item, iIdx) => (
                                        <Link
                                          key={iIdx}
                                          to={item.href}
                                          className="block px-5 py-2.5 text-[14px] text-slate-600 dark:text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                        >
                                          {item.label}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                </>
                              ) : (
                                <Link
                                  to={sub.href}
                                  className="flex items-center gap-3 px-5 py-3 text-[14px] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors"
                                >
                                  {sub.icon && <span className="text-slate-400 hover:text-primary transition-colors">{sub.icon}</span>}
                                  {sub.title || sub.label}
                                </Link>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    className={cn(
                      "px-3 py-2.5 rounded-xl font-medium text-[13px] xl:text-[14px] transition-all duration-300",
                      isScrolled ? "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary" : "text-white hover:bg-white/10"
                    )}
                  >
                    {link.title}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Theme & Language Switchers */}
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={cn(
                  "p-2 rounded-xl transition-all duration-300",
                  isScrolled 
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={toggleLanguage}
                className={cn(
                  "px-3 py-2 rounded-xl text-[13px] font-bold transition-all duration-300",
                  isScrolled 
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {i18n.language.toUpperCase().substring(0, 2)}
              </button>
            </div>
            </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                "p-2.5 rounded-xl transition-all duration-200",
                isScrolled 
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" 
                  : "bg-white/10 text-white hover:bg-white/20"
              )}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "p-2.5 rounded-xl transition-all duration-200",
                isScrolled 
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" 
                  : "bg-white/10 text-white hover:bg-white/20"
              )}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-2xl transition-all duration-300 ease-out z-40 overflow-hidden",
          isMobileMenuOpen ? "max-h-[85vh] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-4 py-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {/* Mobile Language Switcher */}
          <div className="flex justify-end mb-4 px-4">
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
            >
              {i18n.language.toUpperCase().substring(0, 2)}
            </button>
          </div>

          {navLinks.map((link, idx) => (
            <div key={idx} className="border-b border-slate-50 dark:border-slate-800 last:border-0">
              <div className="flex items-center justify-between">
                <Link
                  to={link.href}
                  className="flex-1 py-4 text-slate-900 dark:text-slate-100 font-semibold text-[15px] hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </Link>
                {link.submenu && (
                  <button
                    onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === link.title ? null : link.title)}
                    className="p-4 text-slate-400 hover:text-primary transition-colors"
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        activeMobileSubmenu === link.title && "rotate-180"
                      )}
                    />
                  </button>
                )}
              </div>
              
              {link.submenu && activeMobileSubmenu === link.title && (
                <div className="bg-slate-50/50 dark:bg-slate-800/50 rounded-xl mb-4 px-4 py-2">
                  {link.submenu.map((sub, sIdx) => (
                    <div key={sIdx} className="py-2">
                      {"items" in sub ? (
                        <>
                          <div className="text-[14px] font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-2">
                            {sub.icon && <span className="text-slate-400">{sub.icon}</span>}
                            {sub.title}
                          </div>
                          <div className="pl-4 space-y-1">
                            {sub.items.map((item, iIdx) => (
                              <Link
                                key={iIdx}
                                to={item.href}
                                className="block py-2 text-[14px] text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                          <Link
                            to={sub.href}
                            className="block py-2 text-[14px] text-slate-600 dark:text-slate-300 font-medium hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sub.title || sub.label}
                          </Link>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          </div>
        </div>
      </header>
  );
};
