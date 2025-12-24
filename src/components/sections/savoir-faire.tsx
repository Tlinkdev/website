import React from 'react';
import { Smartphone, Wifi, Globe, Users, ArrowDownUp, ShieldHalf } from 'lucide-react';

const SavoirFaire = () => {
  const expertise = [
    {
      icon: <Smartphone size={45} strokeWidth={1.5} />,
      label: "Mobile",
    },
    {
      icon: <Wifi size={45} strokeWidth={1.5} />,
      label: "WiFi",
    },
    {
      icon: <Globe size={45} strokeWidth={1.5} />,
      label: "VPN",
    },
    {
      icon: <Users size={45} strokeWidth={1.5} />,
      label: "Communication unifiée",
    },
    {
      icon: <ArrowDownUp size={45} strokeWidth={1.5} />,
      label: "Fibre",
    },
    {
      icon: <ShieldHalf size={45} strokeWidth={1.5} />,
      label: "Sécurité",
    },
  ];

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Section Heading */}
        <div className="text-center mb-[50px]">
          <h2 className="text-[32px] font-bold font-display text-[#4a4a4a] uppercase relative pb-[20px] mb-[30px] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[40px] after:height-[3px] after:bg-[#0088cc]">
            UN SAVOIR FAIRE
          </h2>
          
          <div className="max-w-[800px] mx-auto">
            <p className="text-[15px] leading-[1.6] text-[#888888] font-body mb-[20px]">
              Avec l’évolution des usages et l’arrivée du tout à l’IP le lien internet et les connexions ont pris une place principale dans les réseaux d’entreprises.
            </p>
            <p className="text-[15px] leading-[1.6] text-[#888888] font-body">
              La meilleure façon de satisfaire ces entreprises est d’être au plus proche de leurs besoins et de leurs envies.
            </p>
          </div>
        </div>

        {/* Decorative Divider Line */}
        <div className="flex justify-center mb-[60px]">
          <div className="w-[40px] h-[3px] bg-[#0088cc]"></div>
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-[60px] md:gap-y-[80px]">
          {expertise.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="text-[#0088cc] mb-[20px] transition-transform duration-300 hover:scale-110">
                {/* Custom rendering to match the flat corporate look from screenshots */}
                <div className="flex items-center justify-center p-2">
                  {item.icon}
                </div>
              </div>
              <span className="text-[14px] font-body text-[#888888]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SavoirFaire;