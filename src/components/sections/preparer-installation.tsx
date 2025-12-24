import React from 'react';

const PreparerInstallation = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="max-w-[1170px] mx-auto px-[15px]">
        {/* Section Header */}
        <h2 className="font-display text-[24px] font-bold text-[#4a4a4a] text-center uppercase tracking-[1px] mb-[20px] leading-tight">
          PRÉPARER L’INSTALLATION POUR MIEUX LA RÉUSSIR
        </h2>

        {/* Section Image */}
        <div className="my-[40px] flex justify-center">
          <div className="relative w-full max-w-[577px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-3-5.jpg"
              alt="Technicien préparant l'installation dans une salle serveur"
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Section Description */}
        <div className="max-w-[800px] mx-auto">
          <p className="font-display text-[14px] font-normal leading-[1.8] text-[#999999] text-center">
            Avant l’installation matérielle, un audit technique est systématiquement réalisé pour préparer au mieux le déploiement de votre solution. 
            Tout est mis en œuvre, de l’analyse de l’existant à la prise en compte de tous vos paramètres organisationnels, pour nous assurer que la migration se déroule le mieux possible. 
            Un incontournable pour démarrer notre relation sur de bonnes bases.
          </p>
        </div>

        {/* Bottom Divider */}
        <hr className="mt-[40px] border-0 border-t border-[#eeeeee]" />
      </div>
    </section>
  );
};

export default PreparerInstallation;