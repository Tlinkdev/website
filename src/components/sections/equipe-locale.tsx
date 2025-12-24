import React from 'react';

const EquipeLocale = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Section Header */}
        <div className="text-center mb-[20px]">
          <h2 className="font-display text-[24px] font-bold text-[#4a4a4a] uppercase tracking-[1px] mb-[20px]">
            UNE ÉQUIPE LOCALE PLUS PROCHE DE VOUS
          </h2>
        </div>

        {/* Featured Image */}
        <div className="flex justify-center mb-[40px]">
          <div className="relative w-full max-w-[800px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-2-4.jpg"
              alt="Équipe locale - Compass Client"
              className="mx-auto block h-auto w-full rounded-2xl"
            />
          </div>
        </div>

        {/* Section Content */}
        <div className="max-w-[800px] mx-auto">
          <p className="font-body text-[14px] font-normal leading-[1.8] text-[#999999] text-center mb-[25px]">
            Notre organisation est pensée pour être efficace et répondre de façon réactive et adaptée à vos problématiques. 
            Nos équipes de proximité, installées localement, sont à taille humaine, dotées d’une autonomie et d’un pouvoir d’agir qui ne les contraignent pas à en référer au « siège » pour vous apporter une réponse rapide et pertinente.
          </p>
          <p className="font-body text-[14px] font-normal leading-[1.8] text-[#999999] text-center">
            Votre dossier est pris en main immédiatement et suivi sans discontinuité par votre interlocuteur de référence.
          </p>
        </div>

        {/* Separator - Matching the lightness of #eeeeee and margin from globals.css */}
        <hr className="mt-[40px] border-0 border-t border-[#eeeeee]" />
      </div>
    </section>
  );
};

export default EquipeLocale;