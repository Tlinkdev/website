import React from 'react';

export const QualiopiSection = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-xl font-bold text-[#212529] mb-6 font-verdana">ACTION DE FORMATION</h2>
        
          <div className="flex justify-center mb-6">
            <a 
              href="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/certificat-1766487127390.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              download="certificat-qualiopi.pdf"
            >
              <img 
                alt="certificat" 
                src="https://tlinkoperateur.com/images/qualiopi.png" 
                className="h-48 w-auto object-contain"
              />
            </a>
          </div>
          
          <div className="max-w-4xl mx-auto text-[#212529] mb-8 font-verdana leading-relaxed">
            <p className="mb-4">
              T-LINK NETWORK OPERATEUR est un établissement de formation agréé sous le numéro 84692118369 RCS LYON Siret 85152424900014 code NAF 4652Z
            </p>
            <p className="font-semibold uppercase tracking-wider">
              COPYRIGHT 2019- 2025 T-LINK FORMATION. www.tlinkoperateur.com
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 font-verdana text-sm">
            <a 
              href="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/certificat-1766487127390.pdf" 
              className="text-[#84cc16] hover:underline uppercase font-bold"
              target="_blank"
              rel="noopener noreferrer"
              download="certificat-qualiopi.pdf"
            >
              CERTIFICAT-ATTESTATION
            </a>
          <a 
            href="#hs_cos_wrapper_module_14966825599871244" 
            className="text-[#84cc16] hover:underline uppercase font-bold"
          >
            RECLAMATION
          </a>
        </div>
      </div>
    </section>
  );
};

export default QualiopiSection;
