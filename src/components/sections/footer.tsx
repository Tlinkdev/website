import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-[60px] pb-[40px] font-sans">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Certification Section */}
        <div className="flex flex-col items-center mb-8">
          <h4 className="text-[18px] font-bold text-[#333333] mb-4 text-center">
            ACTION DE FORMATION
          </h4>
          <div className="relative w-[184px] h-[95px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/qualiopi-12.png"
              alt="Qualiopi certification"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Legal and Copyright Info */}
        <div className="text-center border-t border-[#eeeeee] pt-8">
          <p className="text-[13px] leading-[1.8] text-[#666666] mb-2 uppercase tracking-wide">
            T-LINK NETWORK OPERATEUR est un établissement de formation agréé sous le numéro 84692118369 RCS LYON Siret 85152424900014
            <br className="hidden md:block" />
            code NAF 4652Z COPYRIGHT 2019- 2025 T-LINK FORMATION. {' '}
            <a 
              href="https://www.tlinkoperateur.com" 
              className="hover:text-[#007abf] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.tlinkoperateur.com
            </a>
          </p>
        </div>

        {/* Secondary Navigation */}
        <div className="flex justify-center gap-6 mt-6">
          <a 
            href="#" 
            className="text-[13px] font-bold text-[#a5c339] uppercase tracking-wider hover:text-[#007abf] transition-colors"
          >
            CERTIFICAT-ATTESTATION
          </a>
          <a 
            href="#" 
            className="text-[13px] font-bold text-[#a5c339] uppercase tracking-wider hover:text-[#007abf] transition-colors"
          >
            RECLAMATION
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;