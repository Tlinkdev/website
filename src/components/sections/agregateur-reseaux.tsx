import React from 'react';

const AgregateurReseaux = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        {/* Section Heading */}
        <div className="mb-[30px] text-center">
          <h2 className="font-display text-[24px] font-bold text-[#4a4a4a] uppercase tracking-[1px] leading-[1.2] max-w-[900px] mx-auto">
            AGRÉGATEUR DE RÉSEAUX D’INFRASTRUCTURES, UN SERVICE AU-DELÀ DES NORMES
          </h2>
        </div>

        {/* Section Image */}
        <div className="my-[40px] flex justify-center">
          <div className="relative w-full max-w-[1000px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-8-10.jpg"
              alt="Agrégateur de réseaux d'infrastructures"
              className="mx-auto block h-auto w-full object-contain rounded-2xl"
            />
          </div>
        </div>

        {/* Section Description */}
        <div className="max-w-[800px] mx-auto text-center">
          <p className="font-body text-[14px] font-normal leading-[1.8] text-[#999999]">
            Interconnecté à l’ensemble des réseaux d’infrastructure du territoire (opérateurs historiques et alternatifs, 
            réseaux d’initiative publique, DSP, boucles métropolitaine, nous avons très largement investi pour créer 
            des outils permettant d’identifier l’infrastructure réseau la plus adaptée sur chacun de vos sites. 
            Ainsi, nous pouvons vous offrir les meilleurs niveaux de sécurité, de disponibilité, de performances et de simplicité opérationnelle.
          </p>
        </div>

        {/* Bottom Decorative Separator (Matches the pattern of other sections) */}
        <div className="mt-[40px] border-t border-[#eeeeee]" />
      </div>
    </section>
  );
};

export default AgregateurReseaux;