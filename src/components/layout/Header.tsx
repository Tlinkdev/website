import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X, Phone, Globe, Laptop, Ticket, Info, ShieldCheck, Users, Mail, GraduationCap, HeadphonesIcon, HelpCircle, Briefcase, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const LOGO_URL = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/tlink-network-operateur-resized-1767017095608.webp?width=8000&height=8000&resize=contain";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const location = useLocation();

  const isActiveLink = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname === href || location.pathname.startsWith(href + "/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    {
      title: "Offres",
      href: "/offres",
      icon: <Briefcase className="h-4 w-4" />,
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
      title: "Solutions",
      href: "/solutions",
      icon: <Network className="h-4 w-4" />,
      submenu: [
        { label: "Fibre", href: "/solutions/fibre", icon: <Network className="h-4 w-4" /> },
        { label: "WiFi", href: "/solutions/wifi", icon: <Globe className="h-4 w-4" /> },
        { label: "Studio musical", href: "/solutions/studio-musical", icon: <HeadphonesIcon className="h-4 w-4" /> },
        { label: "Supervision", href: "/solutions/supervision", icon: <Laptop className="h-4 w-4" /> },
      ],
    },
    { title: "Audit", href: "/audit", icon: <Info className="h-4 w-4" /> },
    { title: "Relation Clients", href: "/relation-clients", icon: <Users className="h-4 w-4" /> },
    {
      title: "T-Link",
      href: "/t-link",
      icon: <Info className="h-4 w-4" />,
      submenu: [
        { label: "À propos", href: "/a-propos", icon: <Info className="h-4 w-4" /> },
        { label: "Nos partenaires", href: "/t-link/partenaires", icon: <Users className="h-4 w-4" /> },
        { label: "Engagements et valeurs", href: "/t-link/engagements", icon: <ShieldCheck className="h-4 w-4" /> },
      ],
    },
    { title: "Formation", href: "/formation", icon: <GraduationCap className="h-4 w-4" /> },
    { title: "Support", href: "/support", icon: <HelpCircle className="h-4 w-4" /> },
    { title: "Contactez-nous", href: "/contact?subject=Prise%20de%20contact", icon: <Mail className="h-4 w-4" /> },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center",
          isScrolled || isMobileMenuOpen
            ? "bg-white/90 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border-b border-white/20" 
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center group" onClick={() => setIsMobileMenuOpen(false)}>
              <img
                src={LOGO_URL}
                alt="T-Link Télécom"
                width={150}
                height={40}
                className={cn(
                  "h-10 md:h-12 w-auto transition-all duration-500 group-hover:scale-105",
                  isScrolled || isMobileMenuOpen ? "brightness-100" : "brightness-0 invert"
                )}
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, idx) => (
                <div key={idx} className="relative group h-20 flex items-center">
                  {link.submenu ? (
                    <>
                      <Link
                        to={link.href}
                        className={cn(
                          "flex items-center gap-1 px-4 py-2 rounded-full text-[13px] xl:text-[14px] transition-all duration-300",
                          isScrolled ? "text-slate-700 hover:bg-slate-100 hover:text-[#2563EB]" : "text-white hover:bg-white/10",
                          isActiveLink(link.href) ? "font-bold text-[#2563EB]" : "font-medium"
                        )}
                      >
                        {link.title}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                      </Link>

                      <div className="absolute top-[100%] left-0 w-[280px] opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 pt-2">
                        <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 p-4">
                          {link.submenu.map((sub, sIdx) => (
                            <div key={sIdx} className="relative group/sub">
                              {"items" in sub ? (
                                <>
                                  <div className="flex items-center justify-between px-4 py-3 text-[14px] text-slate-700 hover:bg-slate-50 hover:text-[#2563EB] rounded-xl transition-all cursor-pointer">
                                    <span className="flex items-center gap-3">
                                      {sub.icon && <span className="text-slate-400 group-hover/sub:text-[#2563EB] transition-colors">{sub.icon}</span>}
                                      {sub.title}
                                    </span>
                                    <ChevronRight className="h-4 w-4 opacity-30 group-hover/sub:opacity-100 transition-opacity" />
                                  </div>
                                  <div className="absolute left-full top-0 w-[240px] opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible -translate-x-2 group-hover/sub:translate-x-0 transition-all duration-300 pl-2">
                                    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 p-2">
                                      {sub.items.map((item, iIdx) => (
                                        <Link
                                          key={iIdx}
                                          to={item.href}
                                          className="block px-4 py-2.5 text-[14px] text-slate-600 hover:text-[#2563EB] hover:bg-slate-50 rounded-lg transition-colors"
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
                                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-slate-700 hover:bg-slate-50 hover:text-[#2563EB] rounded-xl transition-all"
                                >
                                  {sub.icon && <span className="text-slate-400 group-hover/sub:text-[#2563EB] transition-colors">{sub.icon}</span>}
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
                        "px-4 py-2 rounded-full text-[13px] xl:text-[14px] transition-all duration-300 flex items-center gap-2",
                        isScrolled ? "text-slate-700 hover:bg-slate-100 hover:text-[#2563EB]" : "text-white hover:bg-white/10",
                        isActiveLink(link.href) ? "font-bold text-[#2563EB]" : "font-medium"
                      )}
                    >
                      {link.title}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "p-2.5 rounded-2xl transition-all duration-300",
                  isScrolled || isMobileMenuOpen
                    ? "bg-slate-100 text-[#2563EB] shadow-sm" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
                aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-40 bg-white transition-all duration-500 ease-in-out",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-20">
          <div className="flex-1 overflow-y-auto px-6 py-8">
            <div className="space-y-1">
              {navLinks.map((link, idx) => (
                <div key={idx} className="group">
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.href}
                      className={cn(
                        "flex-1 flex items-center gap-4 py-4 text-[18px] transition-all duration-300",
                        isActiveLink(link.href) ? "text-[#2563EB] font-bold" : "text-slate-900 font-semibold"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                        isActiveLink(link.href) ? "bg-[#2563EB]/10 text-[#2563EB]" : "bg-slate-50 text-slate-400 group-hover:bg-[#2563EB]/5 group-hover:text-[#2563EB]"
                      )}>
                        {link.icon}
                      </div>
                      {link.title}
                    </Link>
                    {link.submenu && (
                      <button
                        onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === link.title ? null : link.title)}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                          activeMobileSubmenu === link.title ? "bg-slate-100 text-slate-900" : "text-slate-400"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 transition-transform duration-500",
                            activeMobileSubmenu === link.title && "rotate-180"
                          )}
                        />
                      </button>
                    )}
                  </div>
                  
                  {link.submenu && (
                    <div className={cn(
                      "overflow-hidden transition-all duration-500 ease-in-out pl-14",
                      activeMobileSubmenu === link.title ? "max-h-[800px] mb-4 opacity-100" : "max-h-0 opacity-0"
                    )}>
                      {link.submenu.map((sub, sIdx) => (
                        <div key={sIdx} className="py-2">
                          {"items" in sub ? (
                            <div className="space-y-3">
                              <div className="text-[15px] font-bold text-slate-800 flex items-center gap-2 mt-2">
                                {sub.title}
                              </div>
                              <div className="space-y-1">
                                {sub.items.map((item, iIdx) => (
                                  <Link
                                    key={iIdx}
                                    to={item.href}
                                    className="block py-2 text-[15px] text-slate-500 hover:text-[#2563EB] transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <Link
                              to={sub.href}
                              className="flex items-center gap-2 py-2 text-[15px] text-slate-600 font-medium hover:text-[#2563EB] transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {sub.title || sub.label}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {idx < navLinks.length - 1 && <div className="h-px bg-slate-100 my-1 ml-14" />}
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-6 bg-slate-50/50 border-t border-slate-100">
            <div className="grid grid-cols-2 gap-4">
              <a 
                href="tel:0123456789" 
                className="flex items-center justify-center gap-2 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-bold shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                <Phone className="h-4 w-4 text-[#2563EB]" />
                Appeler
              </a>
              <Link 
                to="/contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-4 bg-[#2563EB] text-white rounded-2xl font-bold shadow-[0_10px_20px_-5px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(37,99,235,0.4)] transition-all active:scale-95"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
