import React from 'react';

const RegionalPresence = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Header Section */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[36px] font-bold text-[#4a4a4a] uppercase tracking-[1.8px] mb-[20px] font-display leading-[1.2]">
            UN OPÉRATEUR MADE IN LYON
          </h2>
          
          {/* Blue Divider */}
          <div className="w-[40px] h-[3px] bg-[#0088cc] mx-auto mb-[30px]" />
          
          {/* Description */}
          <div className="max-w-[780px] mx-auto">
            <p className="text-[16px] leading-[1.8] text-[#999999] font-body text-center">
              T-link network opérateur bénéficie d’une implantation régionale avec cette identité locale qui nous caractérise tout en bénéficiant des évolutions techniques, commerciales que nous apportent ces influences et ces partenariats nationaux. L’évolution et le développement ne nous empêche pas de rester proche de nos clients.
            </p>
          </div>
        </div>

        {/* Map Section */}
        <div className="relative flex justify-center items-center mt-[40px]">
          <div className="relative w-full max-w-[600px] lg:max-w-[700px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/Carte-de-France-tlink-operateur-3.jpg"
              alt="Carte de France T-Link"
              className="object-contain w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionalPresence;