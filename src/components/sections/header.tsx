import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "OFFRES", href: "offre.php" },
    { name: "SOLUTIONS", href: "solutions.php" },
    { name: "AUDIT", href: "audit.php" },
    { name: "RELATION CLIENTS", href: "relation_clients.php" },
    { name: "T-LINK", href: "societe.php" },
    { name: "FORMATION", href: "formations.php" },
    { name: "SUPPORT", href: "https://support.tlinkoperateur.com/support/" },
    { name: "CONTACTEZ-NOUS", href: "contact.php" },
  ];

  // Logic to determine which logo to show based on scroll state
  // Even if the design instruction says "white T-Link logo", 
  // typical behavior for this site is white on transparent hero, color on white sticky.
  const whiteLogo = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-blanc-1.png";
  const colorLogo = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-2.png";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ${
        isScrolled 
          ? "bg-white shadow-md py-2 border-b border-gray-100" 
          : "bg-transparent py-[20px]"
      }`}
    >
      <div className="container max-w-[1170px] mx-auto px-[15px] flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <a href="/" className="block relative h-[38px] w-[135px]">
            <img
              src={isScrolled ? colorLogo : whiteLogo}
              alt="T-link Network Operateur"
              className="object-contain h-full w-auto"
            />
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-[20px]">
          {navLinks.map((link) => (
            <div key={link.name} className="group relative">
              <a
                href={link.href}
                className={`text-[13px] font-bold tracking-[1px] transition-colors duration-200 flex items-center gap-1 ${
                  isScrolled ? "text-[#4a4a4a] hover:text-[#0088cc]" : "text-white hover:opacity-80"
                }`}
              >
                {link.name}
              </a>
            </div>
          ))}
          
          {/* Hamburger (always present but functional on mobile) */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className={`ml-4 transition-colors ${isScrolled ? "text-[#4a4a4a]" : "text-white"}`}
          >
            <Menu size={20} />
          </button>
        </nav>

        {/* Mobile & Tablet Toggle (shown when screen smaller than lg) */}
        <div className="lg:hidden flex items-center gap-4">
           {/* Even mobile screen shows a persistent hamburger for the slide menu */}
           <button 
            onClick={() => setMobileMenuOpen(true)}
            className={`transition-colors ${isScrolled ? "text-[#4a4a4a]" : "text-white"}`}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Side Slide Menu (Mobile + Desktop Overlay) */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[10000] transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-0 right-0 h-full w-[300px] md:w-[400px] bg-white shadow-2xl transition-transform duration-300 ease-in-out transform ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Menu Header */}
          <div className="bg-[#333c4e] text-white p-[20px] flex items-center justify-between">
            <span className="text-[18px] font-bold uppercase tracking-wider">Menu</span>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Links */}
          <div className="overflow-y-auto h-[calc(100%-68px)]">
            <ul className="divide-y divide-gray-100">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="block px-[30px] py-[15px] text-[14px] font-semibold text-[#4a4a4a] hover:bg-gray-50 hover:text-[#0088cc] uppercase tracking-wide"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              {/* Extra social/contact info could go here as per original slide menu */}
              <li className="p-[30px] pt-[20px] bg-gray-50 mt-4">
                <div className="text-[13px] text-[#999999] leading-relaxed">
                  <p className="font-bold mb-2 text-[#4a4a4a]">T-LINK NETWORK</p>
                  <p>Opérateur télécom régional</p>
                  <p className="mt-4">Contact : 04 82 53 10 10</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;