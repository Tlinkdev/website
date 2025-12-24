import React from 'react';
import Image from 'next/image';

const OperateurLyon = () => {
  return (
    <section className="bg-white py-[80px] overflow-hidden">
      <div className="container mx-auto max-w-[1170px] px-[15px]">
        {/* Section Header */}
        <div className="text-center mb-[50px]">
          <h2 className="font-display text-[32px] font-bold text-[#4a4a4a] uppercase mb-[30px] relative pb-[20px] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[40px] after:height-[3px] after:bg-[#0088cc]">
            UN OPÉRATEUR MADE IN LYON
          </h2>
          <div className="max-w-[800px] mx-auto">
            <p className="font-body text-[15px] leading-[1.6] text-[#888888] mb-0">
              T-link network opérateur bénéficie d’une implantation régionale avec cette identité locale qui nous caractérise tout en bénéficiant des évolutions techniques, commerciales que nous apportent ces influences et ces partenariats nationaux. L’évolution et le développement ne nous empêche pas de rester proche de nos clients.
            </p>
          </div>
        </div>

        {/* Map Section */}
        <div className="relative flex justify-center items-center mt-[40px]">
          <div className="relative w-full max-w-[690px]">
            {/* The stylized map of France */}
            <div className="relative aspect-[1.1/1] w-full">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/Carte-de-France-tlink-operateur-3.jpg"
                alt="Carte de France T-Link Network Opérateur"
                fill
                className="object-contain"
                priority
              />
              
              {/* Note: The logos are already embedded in the provided image asset 
                  based on the screenshot and the asset source. If they needed to be 
                  positioned manually over a blank map, absolute positioning with percentage 
                  offsets would be used here. Given the specific asset URL provided, 
                  it contains the logos geographically placed as requested. */}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        h2::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 3px;
          background-color: #0088cc;
        }
      `}</style>
    </section>
  );
};

export default OperateurLyon;