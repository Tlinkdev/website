import React from 'react';

/**
 * PartnersGrid Component
 * Clones the technology partner section with a 4-column layout on desktop.
 * Uses the exact assets and spacing defined in the design system.
 */

const partnersData = [
  {
    name: 'Cisco Meraki',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_cisco_meraki-1.svg',
    width: 175,
    height: 40,
  },
  {
    name: 'Ruckus',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logos_ruckus-2.svg',
    width: 160,
    height: 50,
  },
  {
    name: 'Aerohive',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_20Aerohive_Networks-3.svg',
    width: 160,
    height: 45,
  },
  {
    name: 'Ascom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-1-3.png',
    width: 140,
    height: 40,
  },
  {
    name: 'Google',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_google-4.svg',
    width: 150,
    height: 50,
  },
  {
    name: 'Yealink',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-2-6.png',
    width: 140,
    height: 40,
  },
  {
    name: 'Fortinet',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-4-7.jpg',
    width: 140,
    height: 30,
  },
  {
    name: 'Samsung',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_samsung-5.svg',
    width: 160,
    height: 35,
  },
  {
    name: 'Mitel',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/images_5.png',
    width: 130,
    height: 40,
  },
  {
    name: 'Alcatel-Lucent',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-7-9.png',
    width: 160,
    height: 40,
  },
  {
    name: 'Kosc Telecom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/logo_kosc_telecom-width_160_name_logo_kosc_telecom-8.png',
    width: 150,
    height: 55,
  },
  {
    name: 'OVH',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-5-4.jpg',
    width: 140,
    height: 45,
  },
];

const PartnersGrid = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Header Section */}
        <div className="text-center mb-[40px]">
          <h1 className="font-display text-[48px] font-bold leading-tight uppercase text-[#444444] mb-8">
            UN PARTENARIAT FORT - SOLIDE
          </h1>
          <h4 className="font-display text-[18px] font-semibold tracking-[1px] uppercase text-[#444444] mb-6">
            LA QUALITÉ ET L’INNOVATION ENTOURÉ DES MEILLEURS ACTEURS SPÉCIALISÉS DU MARCHÉ
          </h4>
          <p className="font-body text-[15px] text-[#777777] leading-[1.6] max-w-[800px] mx-auto mb-6">
            Nos partenaires ont été choisis avec une très grande exigence et ce dans un souci de qualité. Ces fournisseurs nous ont permis d’arriver à une qualité de réseau et de service optimale.
          </p>
          <div className="w-[40px] h-[3px] bg-[#0088cc] mx-auto mb-[60px]" />
        </div>

        {/* Partner Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-y-[60px] items-center justify-items-center">
          {partnersData.map((partner, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center p-10 w-full h-full transition-opacity duration-300 hover:opacity-80"
            >
              <div className="relative w-full flex justify-center">
                <img
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  className="object-contain grayscale-0"
                  style={{
                    maxWidth: '100%',
                    height: 'auto',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersGrid;