import React from 'react';
import { Smartphone, Wifi, Globe, Users, ArrowDownUp, ShieldCheck } from 'lucide-react';

const ExpertiseIcons = () => {
  const expertises = [
    {
      icon: <Smartphone className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "Mobile",
    },
    {
      icon: <Wifi className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "WiFi",
    },
    {
      icon: <Globe className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "VPN",
    },
    {
      icon: <Users className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "Communication unifiée",
    },
    {
      icon: <ArrowDownUp className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "Fibre",
    },
    {
      icon: <ShieldCheck className="w-[45px] h-[45px] text-[#0088cc]" strokeWidth={1.5} />,
      label: "Sécurité",
    },
  ];

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1170px] px-[15px]">
        {/* Section Heading */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[36px] font-bold text-[#4a4a4a] uppercase tracking-[0.05em] mb-[1rem]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            UN SAVOIR FAIRE
          </h2>
          
          <div className="max-w-[800px] mx-auto mb-[20px]">
            <p className="text-[#999999] text-[16px] leading-[1.6] mb-[20px]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Avec l’évolution des usages et l’arrivée du tout à l’IP le lien internet et les connexions ont pris une place principale dans les réseaux d’entreprises.
            </p>
            <p className="text-[#999999] text-[16px] leading-[1.6]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              La meilleure façon de satisfaire ces entreprises est d’être au plus proche de leurs besoins et de leurs envies.
            </p>
          </div>

          {/* Blue Divider Accent */}
          <div className="w-[40px] h-[3px] bg-[#0088cc] mx-auto mt-[30px] mb-[50px]"></div>
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[60px] gap-x-[30px]">
          {expertises.map((item, index) => (
            <div key={index} className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-[15px] flex items-center justify-center">
                {item.icon}
              </div>
              <span className="text-[#999999] text-[14px] font-semibold text-center uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseIcons;