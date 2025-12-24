"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const navigationItems = [
    {
      label: "OFFRES",
      href: "/offre.php",
      children: [
        {
          label: "Téléphonie",
          href: "",
          children: [
            { label: "Fixe VoiP - SIP", href: "/sip_voip.php" },
            { label: "Hébérgée", href: "/sip_hebergee.php" },
            { label: "Unifiée", href: "/sip_unifiee.php" },
          ],
        },
        {
          label: "Internet",
          href: "",
          children: [
            { label: "xDSL", href: "/net_xdsl.php" },
            { label: "Fibre", href: "/net_fibre.php" },
            { label: "VPN", href: "/net_vpn.php" },
          ],
        },
        {
          label: "Équipements",
          href: "",
          children: [
            { label: "PBX - Standard", href: "/equipement_pbx.php" },
            { label: "Santé", href: "/equipement_sante.php" },
            { label: "Centre d'appel", href: "/equipement_call.php" },
          ],
        },
        { label: "Sécurité", href: "/securite.php" },
        { label: "Mobile", href: "/mobile.php" },
      ],
    },
    {
      label: "Solutions",
      href: "/solutions.php",
      children: [
        { label: "Fibre", href: "/solution_fibre.php" },
        { label: "WiFi", href: "/solution_wifi.php" },
        { label: "Studio musical", href: "/solution_studio.php" },
        { label: "Supervision", href: "/solution_extranet.php" },
      ],
    },
    { label: "Audit", href: "/audit.php" },
    { label: "RELATION CLIENTS", href: "/relation_clients.php" },
    {
      label: "T-LINK",
      href: "javascript:;",
      children: [
        { label: "La société", href: "/societe.php" },
        { label: "Nos partenaires", href: "/partenaires.php" },
        { label: "Engagements et valeurs", href: "/engagements.php" },
      ],
    },
    { label: "Contactez-nous", href: "/contact.php" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] bg-white border-b border-[#eeeeee]">
      <div className="container mx-auto px-4 lg:px-[15px] max-w-[1170px]">
        <div className="flex items-center justify-between h-[95px] py-5">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="block">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-1.png"
                alt="T-link Network Operateur"
                width={135}
                height={38}
                priority
                className="w-[135px] h-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center space-x-[25px]">
              {navigationItems.map((item) => (
                <li
                  key={item.label}
                  className="relative group h-[95px] flex items-center"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="nav-link flex items-center gap-1 text-[12px] font-bold text-[#333333] uppercase tracking-[0.5px] font-nav hover:text-[#0099cc] transition-colors duration-300"
                  >
                    {item.label}
                  </a>

                  {item.children && activeDropdown === item.label && (
                    <div className="absolute top-[95px] left-0 min-w-[200px] bg-white border-t-2 border-[#0099cc] shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li key={child.label} className="relative group/sub">
                            {child.children ? (
                              <>
                                <button className="w-full text-left px-5 py-3 text-[12px] font-bold text-[#333333] hover:text-[#0099cc] hover:bg-gray-50 flex items-center justify-between uppercase">
                                  {child.label}
                                  <ChevronRight size={14} />
                                </button>
                                <div className="absolute top-0 left-full min-w-[180px] bg-white border-l border-gray-100 shadow-md hidden group-hover/sub:block animate-in fade-in slide-in-from-left-2 duration-200">
                                  <ul className="py-2">
                                    {child.children.map((subChild) => (
                                      <li key={subChild.label}>
                                        <a
                                          href={subChild.href}
                                          className="block px-5 py-2.5 text-[11px] font-semibold text-[#4a4a4a] hover:text-[#0099cc] hover:bg-gray-50 uppercase"
                                        >
                                          {subChild.label}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </>
                            ) : (
                              <a
                                href={child.href}
                                className="block px-5 py-3 text-[12px] font-bold text-[#333333] hover:text-[#0099cc] hover:bg-gray-50 uppercase"
                              >
                                {child.label}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-[#4a4a4a] hover:text-[#0099cc] transition-colors"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`fixed inset-0 bg-black/50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMobileMenu}
      />
      <div
        className={`fixed top-0 right-0 h-full w-[300px] bg-white shadow-xl lg:hidden transform transition-transform duration-300 ease-in-out z-[10000] overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 bg-[#333333] text-white flex justify-between items-center mb-4">
          <span className="font-bold text-lg uppercase">Menu</span>
          <button onClick={toggleMobileMenu} className="p-1">
            <X size={24} />
          </button>
        </div>
        <nav className="px-2">
          <ul className="space-y-1">
            {navigationItems.map((item) => (
              <li key={item.label} className="border-b border-gray-100 last:border-0">
                <div className="flex items-center justify-between">
                  <a
                    href={item.href}
                    className="block px-4 py-4 text-[13px] font-bold text-[#333333] uppercase hover:text-[#0099cc]"
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <button className="p-4 text-gray-400">
                      <ChevronDown size={18} />
                    </button>
                  )}
                </div>
                {item.children && (
                  <ul className="bg-gray-50 pl-4 overflow-hidden transition-all duration-300">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block px-4 py-3 text-[12px] font-semibold text-[#666666] uppercase hover:text-[#0099cc]"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;