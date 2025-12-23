"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NavigationMenu = () => {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    {
      title: "OFFRES",
      href: "/offre",
      children: [
        {
          title: "Téléphonie",
          href: "#",
          subChildren: [
            { title: "Fixe VoiP - SIP", href: "/sip_voip" },
            { title: "Hébérgée", href: "/sip_hebergee" },
            { title: "Unifiée", href: "/sip_unifiee" },
          ],
        },
        {
          title: "Internet",
          href: "#",
          subChildren: [
            { title: "xDSL", href: "/net_xdsl" },
            { title: "Fibre", href: "/net_fibre" },
            { title: "VPN", href: "/net_vpn" },
          ],
        },
        {
          title: "Équipements",
          href: "#",
          subChildren: [
            { title: "PBX - Standard", href: "/equipement_pbx" },
            { title: "Santé", href: "/equipement_sante" },
            { title: "Centre d'appel", href: "/equipement_call" },
          ],
        },
        { title: "Sécurité", href: "/securite" },
        { title: "Mobile", href: "/mobile" },
      ],
    },
    {
      title: "Solutions",
      href: "/solutions",
      children: [
        { title: "Fibre", href: "/solution_fibre" },
        { title: "WiFi", href: "/solution_wifi" },
        { title: "Studio musical", href: "/solution_studio" },
        { title: "Supervision", href: "/solution_extranet" },
      ],
    },
    { title: "Audit", href: "/audit" },
    { title: "RELATION CLIENTS", href: "/relation_clients" },
    {
      title: "T-LINK",
      href: "#",
      children: [
        { title: "La société", href: "/societe" },
        { title: "Nos partenaires", href: "/partenaires" },
        { title: "Engagements et valeurs", href: "/engagements" },
      ],
    },
    { title: "Contactez-nous", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-[9999] transition-all duration-300",
        isScrolled ? "bg-white shadow-md py-2" : "bg-white/95 lg:bg-transparent py-4"
      )}
    >
      <div className="container-fluid max-w-[1740px] mx-auto px-4 lg:px-[160px]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="block">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-1.png"
                alt="T-link Network Operateur"
                width={135}
                height={38}
                className="h-[38px] w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0">
            <ul className="flex items-center mb-0">
              {menuItems.map((item) => (
                <li
                  key={item.title}
                  className="relative group px-3"
                  onMouseEnter={() => setActiveSubmenu(item.title)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <a
                    href={item.href}
                    className="flex items-center gap-1 text-[13px] font-bold text-[#333c4e] uppercase hover:text-[#007abf] transition-colors py-4"
                  >
                    {item.title}
                    {item.children && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                  </a>

                  {/* Dropdown Level 1 */}
                  {item.children && (
                    <ul
                      className={cn(
                        "absolute top-full left-0 bg-white min-w-[200px] shadow-lg border-t-2 border-[#007abf] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0",
                        "py-1"
                      )}
                    >
                      {item.children.map((child) => (
                        <li key={child.title} className="relative group/sub">
                          <a
                            href={child.href}
                            className="flex items-center justify-between px-4 py-2 text-[13px] font-medium text-[#4a505e] hover:bg-gray-50 hover:text-[#007abf] transition-colors"
                          >
                            {child.title}
                            {child.subChildren && <ChevronDown size={12} className="-rotate-90" />}
                          </a>

                          {/* Level 2 Submenu */}
                          {child.subChildren && (
                            <ul className="absolute top-0 left-full ml-[-2px] bg-white min-w-[180px] shadow-lg border-t-2 border-[#007abf] opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 py-1">
                              {child.subChildren.map((sub) => (
                                <li key={sub.title}>
                                  <a
                                    href={sub.href}
                                    className="block px-4 py-2 text-[12px] font-medium text-[#4a505e] hover:bg-gray-50 hover:text-[#007abf] transition-colors"
                                  >
                                    {sub.title}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {/* Hamburger for mobile toggle integration - hidden visually on dekstop but exists in grid */}
            <button className="lg:hidden ml-4 p-2 text-[#333c4e]">
              <Menu size={24} />
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#333c4e] hover:text-[#007abf] transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 lg:hidden transition-opacity duration-300",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[300px] bg-white shadow-xl transition-transform duration-300 ease-in-out",
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full">
            <div className="p-6 bg-[#333c4e] text-white flex justify-between items-center">
              <span className="font-bold text-lg uppercase">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              <ul className="space-y-1">
                {menuItems.map((item) => (
                  <li key={item.title} className="border-b border-gray-100">
                    <button
                      className="w-full flex items-center justify-between px-6 py-4 text-[14px] font-bold text-[#333c4e] uppercase"
                      onClick={() =>
                        setActiveSubmenu(activeSubmenu === item.title ? null : item.title)
                      }
                    >
                      {item.title}
                      {item.children && (
                        <ChevronDown
                          size={18}
                          className={cn(
                            "transition-transform",
                            activeSubmenu === item.title && "rotate-180"
                          )}
                        />
                      )}
                    </button>
                    {item.children && activeSubmenu === item.title && (
                      <ul className="bg-gray-50 py-2">
                        {item.children.map((child) => (
                          <li key={child.title}>
                            <a
                              href={child.href}
                              className="block px-10 py-2 text-[14px] font-medium text-[#666] hover:text-[#007abf]"
                            >
                              {child.title}
                            </a>
                            {child.subChildren && (
                              <ul className="pl-6">
                                {child.subChildren.map((sub) => (
                                  <li key={sub.title}>
                                    <a
                                      href={sub.href}
                                      className="block px-10 py-1 text-[13px] text-[#888] hover:text-[#007abf]"
                                    >
                                      - {sub.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationMenu;