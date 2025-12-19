"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, ChevronRight, Menu, X, Phone, Globe, Server, Laptop, Shield, Building2, Headphones, GraduationCap, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      title: "Offres",
      href: "/offres",
      submenu: [
        {
          title: "Téléphonie",
          icon: <Phone className="h-4 w-4" />,
          items: [
            { label: "Fixe VoIP / SIP", href: "/offres/telephonie/voip-sip" },
            { label: "Téléphonie hébergée", href: "#" },
            { label: "Téléphonie unifiée", href: "#" },
          ],
        },
        {
          title: "Internet",
          icon: <Globe className="h-4 w-4" />,
          items: [
            { label: "xDSL", href: "#" },
            { label: "Fibre", href: "#" },
            { label: "VPN", href: "#" },
          ],
        },
        {
          title: "Équipements",
          icon: <Laptop className="h-4 w-4" />,
          items: [
            { label: "PBX – Standard", href: "#" },
            { label: "Centre d'appel", href: "#" },
            { label: "Santé", href: "#" },
            { label: "Sécurité", href: "#" },
          ],
        },
        { title: "Mobile", href: "#", icon: <Phone className="h-4 w-4" /> },
      ],
    },
    {
      title: "Solutions",
      href: "/solutions",
      submenu: [
        { label: "Fibre", href: "#" },
        { label: "WiFi", href: "#" },
        { label: "Studio musical", href: "#" },
        { label: "Supervision", href: "#" },
      ],
    },
    { title: "Audit", href: "#" },
    { title: "Relation Clients", href: "#" },
    {
      title: "T-Link",
      href: "/a-propos",
      submenu: [
        { label: "La société", href: "#" },
        { label: "Nos partenaires", href: "#" },
        { label: "Engagements et valeurs", href: "#" },
      ],
    },
    { title: "Formation", href: "#" },
    { title: "Support", href: "#" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center",
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
            {/* Logo */}
              <a href="/" className="flex items-center gap-3 group">
                <Image
                  src="/logo-tlink.png"
                  alt="Logo"
                  width={170}
                  height={48}
                  className={cn(
                    "h-10 md:h-12 w-auto transition-all duration-300",
                    !isScrolled && "brightness-0 invert"
                  )}
                />
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "font-bold text-lg tracking-tight transition-colors duration-300",
                    isScrolled ? "text-slate-900" : "text-white"
                  )}>
                    TLINK NETWORK OPERATEUR
                  </span>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/logo-tlink-1766147839831.png?width=8000&height=8000&resize=contain"
                    alt="Icon"
                    className="h-6 w-auto animate-pulse"
                  />
                </div>
              </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <div key={idx} className="relative group h-20 flex items-center">
                {link.submenu ? (
                  <>
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2.5 rounded-xl font-medium text-[14px] transition-all duration-300",
                        isScrolled ? "text-slate-700 hover:bg-slate-50 hover:text-primary" : "text-white hover:bg-white/10"
                      )}
                    >
                      {link.title}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute top-[100%] left-0 w-[260px] opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 pt-2">
                      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 overflow-hidden">
                        {link.submenu.map((sub, sIdx) => (
                          <div key={sIdx} className="relative group/sub">
                            {"items" in sub ? (
                              <>
                                <div className="flex items-center justify-between px-5 py-2.5 text-[14px] text-slate-700 hover:bg-slate-50 hover:text-primary cursor-default transition-colors">
                                  <span className="flex items-center gap-2">
                                    {sub.title}
                                  </span>
                                  <ChevronRight className="h-4 w-4 opacity-50" />
                                </div>
                                {/* Sub-submenu (Mega-menu style) */}
                                <div className="absolute left-full top-0 w-[240px] opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible -translate-x-2 group-hover/sub:translate-x-0 transition-all duration-300 pl-2">
                                  <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2">
                                    {sub.items.map((item, iIdx) => (
                                      <a
                                        key={iIdx}
                                        href={item.href}
                                        className="block px-5 py-2 text-[14px] text-slate-600 hover:text-primary hover:bg-slate-50 transition-colors"
                                      >
                                        {item.label}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              </>
                            ) : (
                              <a
                                href={sub.href}
                                className="block px-5 py-2.5 text-[14px] text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                              >
                                {sub.label}
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <a
                    href={link.href}
                    className={cn(
                      "px-4 py-2.5 rounded-xl font-medium text-[14px] transition-all duration-300",
                      isScrolled ? "text-slate-700 hover:bg-slate-50 hover:text-primary" : "text-white hover:bg-white/10"
                    )}
                  >
                    {link.title}
                  </a>
                )}
              </div>
            ))}
            <a
              href="/contact"
              className={cn(
                "ml-4 px-6 py-2.5 rounded-xl font-bold text-[14px] transition-all duration-300",
                isScrolled 
                  ? "bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20" 
                  : "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20"
              )}
            >
              Contactez-nous
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="xl:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "p-2.5 rounded-xl transition-all duration-200",
                isScrolled 
                  ? "bg-slate-100 text-slate-900" 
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
          "xl:hidden fixed inset-x-0 top-20 bg-white border-b border-slate-100 shadow-2xl transition-all duration-300 ease-out z-40 overflow-hidden",
          isMobileMenuOpen ? "max-h-[85vh] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-4 py-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navLinks.map((link, idx) => (
            <div key={idx} className="border-b border-slate-50 last:border-0">
              <div className="flex items-center justify-between">
                <a
                  href={link.href}
                  className="flex-1 py-4 text-slate-900 font-semibold text-[15px] hover:text-primary transition-colors"
                >
                  {link.title}
                </a>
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
                <div className="bg-slate-50/50 rounded-xl mb-4 px-4 py-2">
                  {link.submenu.map((sub, sIdx) => (
                    <div key={sIdx} className="py-2">
                      {"items" in sub ? (
                        <>
                          <div className="text-[14px] font-semibold text-slate-800 mb-1 flex items-center gap-2">
                            {sub.title}
                          </div>
                          <div className="pl-4 space-y-1">
                            {sub.items.map((item, iIdx) => (
                              <a
                                key={iIdx}
                                href={item.href}
                                className="block py-2 text-[14px] text-slate-500 hover:text-primary transition-colors"
                              >
                                {item.label}
                              </a>
                            ))}
                          </div>
                        </>
                      ) : (
                        <a
                          href={sub.href}
                          className="block py-2 text-[14px] text-slate-600 font-medium hover:text-primary transition-colors"
                        >
                          {sub.label}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-6 mb-4">
            <a
              href="/contact"
              className="block w-full text-center bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20"
            >
              Contactez-nous
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;"避坑指南：
1. 确保使用 client 组件，因为涉及到滚动状态。
2. 标志物在透明背景下必须是白色（brightness-0 invert），滚动后恢复原样。
3. 这里的 mega-menu 使用了嵌套结构，桌面端采用 hover 触发，移动端采用点击展开。
4. 容器宽度遵循 globals.css 的 1280px。
5. 色值和字体严格按照 design system。
"