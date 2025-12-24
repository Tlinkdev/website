import React from 'react';

const InstallationMaitrisee = () => {
  return (
    <section className="bg-white flex flex-col items-center">
      {/* Separator from previous section */}
      <div className="w-full max-w-[1170px] px-[15px]">
        <hr className="border-0 border-t border-[#eeeeee] m-0 mb-10 mt-0" />
      </div>

      <div className="container px-[15px] max-w-[1170px] mx-auto text-center py-20">
        {/* Section Heading */}
        <h2 className="font-display text-[24px] font-bold text-[#4a4a4a] tracking-[1px] mb-5 uppercase">
          L’INSTALLATION MAITRISÉE DE BOUT EN BOUT
        </h2>

        {/* Thematic Image */}
        <div className="relative w-full max-w-[580px] mx-auto my-10">
          <img
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-4-6.jpg"
            alt="Dashboards de performance et KPI"
            className="w-full h-auto block object-contain rounded-2xl"
          />
        </div>

        {/* Descriptive Text */}
        <div className="max-w-[800px] mx-auto">
          <p className="font-display text-[14px] font-normal leading-[1.8] text-[#999999] text-center">
            Lors de la phase d’installation, dès signature de votre contrat, un interlocuteur unique de référence est désigné. 
            Vous le rencontrerez en personne pour préparer la mise en place technique de votre solution, il vous communiquera ses coordonnées directes. 
            Il sera en charge de l’intégralité de votre projet, depuis la coordination des intervenants techniques, à la présentation de simulation de votre première facture.
          </p>
        </div>
      </div>

      {/* Decorative Line or Padding for next section */}
      <div className="w-full max-w-[1170px] px-[15px]">
        <hr className="border-0 border-t border-[#eeeeee] m-0 mt-10 mb-0" />
      </div>
    </section>
  );
};

export default InstallationMaitrisee;