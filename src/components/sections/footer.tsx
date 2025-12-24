import React from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#1a1a1a] text-[#888888] font-body text-[14px]">
      {/* Main Footer Content */}
      <div className="container mx-auto max-w-[1170px] px-[15px] pt-[60px] pb-[40px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          
          {/* Company Identity */}
          <div className="flex flex-col space-y-[20px]">
            <div className="mb-[10px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-blanc-1.png"
                alt="T-Link Network Opérateur"
                width={150}
                height={42}
                className="h-auto"
              />
            </div>
            <p className="leading-[1.6]">
              T-LINK network est un opérateur télécom de proximité dédié au monde professionnel. Nous accompagnons les entreprises dans la transformation digitale de leur téléphonie.
            </p>
            <div className="flex gap-[15px]">
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-[16px] uppercase tracking-wider mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-[30px] after:height-[2px] after:bg-primary">
              Nos Solutions
            </h4>
            <ul className="space-y-[12px]">
              <li><a href="/sip_voip.php" className="hover:text-primary transition-colors">Téléphonie Fixe VoIP</a></li>
              <li><a href="/net_fibre.php" className="hover:text-primary transition-colors">Fibre Optique</a></li>
              <li><a href="/mobile.php" className="hover:text-primary transition-colors">Solutions Mobiles</a></li>
              <li><a href="/securite.php" className="hover:text-primary transition-colors">Sécurité Réseaux</a></li>
              <li><a href="/solution_wifi.php" className="hover:text-primary transition-colors">WiFi Professionnel</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-display font-bold text-white text-[16px] uppercase tracking-wider mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-[30px] after:height-[2px] after:bg-primary">
              Assistance
            </h4>
            <ul className="space-y-[12px]">
              <li><a href="/contact.php" className="hover:text-primary transition-colors">Contactez-nous</a></li>
              <li><a href="https://support.tlinkoperateur.com/support/" className="hover:text-primary transition-colors">Support Technique</a></li>
              <li><a href="/audit.php" className="hover:text-primary transition-colors">Demander un Audit</a></li>
              <li><a href="/societe.php" className="hover:text-primary transition-colors">À propos de T-Link</a></li>
              <li><a href="/formations.php" className="hover:text-primary transition-colors">Formations</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-[15px]">
            <h4 className="font-display font-bold text-white text-[16px] uppercase tracking-wider mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-[30px] after:height-[2px] after:bg-primary">
              Contact
            </h4>
            <div className="flex items-start gap-[12px]">
              <MapPin size={18} className="text-primary mt-[3px] shrink-0" />
              <span>Immeuble le Rhône<br />40 quai Charles de Gaulle<br />69006 Lyon - France</span>
            </div>
            <div className="flex items-center gap-[12px]">
              <Phone size={18} className="text-primary shrink-0" />
              <a href="tel:0482531000" className="hover:text-white transition-colors">04 82 53 10 00</a>
            </div>
            <div className="flex items-center gap-[12px]">
              <Mail size={18} className="text-primary shrink-0" />
              <a href="mailto:contact@tlink-network.com" className="hover:text-white transition-colors">contact@tlink-network.com</a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#333333] py-[25px]">
        <div className="container mx-auto max-w-[1170px] px-[15px] flex flex-col md:flex-row justify-between items-center gap-[15px]">
          <p className="mb-0 text-[13px]">
            &copy; {currentYear} T-Link Network Opérateur. Tous droits réservés.
          </p>
          <div className="flex gap-[20px] text-[13px]">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;