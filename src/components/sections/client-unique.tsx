import React from 'react';

const ClientUnique = () => {
  // Asset validation: Using the provided URL from <assets> tag
  const imageUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/rc-1-3.jpg";

  return (
    <section className="py-[80px] bg-white">
      <div className="max-w-[1170px] mx-auto px-[15px]">
        {/* Section Header */}
        <h2 className="font-display text-[24px] font-bold text-[#4a4a4a] text-center uppercase tracking-[1px] mb-[20px]">
          CHAQUE CLIENT EST UNIQUE
        </h2>

        {/* Section Image */}
        <div className="my-[40px] flex justify-center">
          <div className="relative w-full max-w-[800px]">
            <img
              src={imageUrl}
              alt="CHAQUE CLIENT EST UNIQUE"
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Section Description Text */}
        <div className="max-w-[800px] mx-auto">
          <p className="font-body text-[14px] font-normal leading-[1.8] text-[#999999] text-center">
            La relation client est simple, fluide et personnifiée. 
            <br className="hidden md:inline" />
            Des interlocuteurs, experts à chaque étape de la vie du contrat (avant-vente, installation, exploitation), seront vos contacts privilégiés. 
            <br className="hidden md:inline" />
            Vous les connaîtrez personnellement et aurez leurs coordonnées directes. 
            <br className="hidden md:inline" />
            Une expérience inédite de relation clients personnalisée.
          </p>
        </div>

        {/* Separator Line */}
        <hr className="mt-[40px] border-0 border-t border-[#eeeeee]" />
      </div>
    </section>
  );
};

export default ClientUnique;