import React from 'react';

const Footer = () => {
  const footerLinks = [
    {
      title: 'OFFRES',
      items: [
        { name: 'Téléphonie Fixe VoiP - SIP', href: '#' },
        { name: 'Hébérgée', href: '#' },
        { name: 'Unifiée', href: '#' },
        { name: 'Internet xDSL', href: '#' },
        { name: 'Fibre', href: '#' },
        { name: 'VPN', href: '#' },
        { name: 'Équipements PBX - Standard', href: '#' },
        { name: 'Santé', href: '#' },
        { name: 'Centre d\'appel', href: '#' },
        { name: 'Sécurité', href: '#' },
        { name: 'Mobile', href: '#' },
      ],
    },
    {
      title: 'SOLUTIONS',
      items: [
        { name: 'Fibre', href: '#' },
        { name: 'WiFi', href: '#' },
        { name: 'Studio musical', href: '#' },
        { name: 'Supervision', href: '#' },
      ],
    },
    {
      title: 'T-LINK',
      items: [
        { name: 'La société', href: '#' },
        { name: 'Nos partenaires', href: '#' },
        { name: 'Engagements et valeurs', href: '#' },
        { name: 'Audit', href: '#' },
        { name: 'Relation Clients', href: '#' },
        { name: 'Formation', href: '#' },
        { name: 'Support', href: '#' },
        { name: 'Contactez-nous', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-[#ffffff] pt-[80px] pb-[30px] border-t border-[#e5e5e5]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[30px] mb-[60px]">
          {/* Logo & About Column */}
          <div className="flex flex-col">
            <div className="mb-[25px]">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/tlink-network-operateur-2.png"
                alt="T-Link Network Opérateur"
                width={135}
                height={38}
                className="object-contain"
              />
            </div>
            <p className="text-[#999999] text-[14px] leading-[24px]">
              T-LINK est un opérateur télécom de proximité dédié au monde professionnel. Nous accompagnons les entreprises dans leur transformation digitale avec agilité et expertise.
            </p>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="flex flex-col">
              <h4 className="text-[#4a4a4a] text-[13px] font-bold uppercase tracking-[1px] mb-[25px]">
                {section.title}
              </h4>
              <ul className="space-y-[10px]">
                {section.items.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="text-[#999999] text-[13px] hover:text-[#0088cc] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-[30px] border-t border-[#f0f0f0] flex flex-col md:flex-row justify-between items-center gap-[15px]">
          <p className="text-[#999999] text-[12px]">
            © {new Date().getFullYear()} T-LINK NETWORK OPÉRATEUR. Tous droits réservés.
          </p>
          <div className="flex gap-[20px]">
            <a href="#" className="text-[#999999] text-[12px] hover:text-[#0088cc]">Mentions Légales</a>
            <a href="#" className="text-[#999999] text-[12px] hover:text-[#0088cc]">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;