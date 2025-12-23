import React from 'react';

const FormationTLinkInfo = () => {
  const assets = {
    serverInfrastructure: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo2-9.jpeg",
  };

  const sections = [
    {
      id: 1,
      title: "QUI SOMMES-NOUS ?",
      content: "T-LINK fête ses 5 ans cette année ! Découvrez notre organisme et ses activités.",
    },
    {
      id: 2,
      title: "NOTRE ORGANISME DE FORMATION",
      content: "Découvrez notre catalogue de formations et nos dispositifs d'accompagnement.",
    },
    {
      id: 3,
      title: "FINANCER MA FORMATION",
      content: "T-LINK vous accompagne dans votre recherche de financement et votre accès à la formation.",
    },
    {
      id: 4,
      title: "ME FORMER EN PRESENTIEL",
      content: "L'alternance entre cours théoriques avec des support technique et cours pratique sur matériel technique une formule gagnant-gagnant !",
    },
  ];

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1170px] px-[15px]">
        <div className="border border-[#eeeeee] rounded-[8px] p-[30px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-start">
            
            {/* Left Content Area */}
            <div className="flex flex-col space-y-[25px]">
              <h3 className="text-[22px] font-bold text-[#333333] uppercase mb-[10px] tracking-tight">
                FORMATION T-LINK
              </h3>
              
              <div className="space-y-[20px]">
                {sections.map((item) => (
                  <div key={item.id} className="group">
                    <h4 className="text-[13px] font-bold text-[#007abf] uppercase mb-[5px] tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-[14px] leading-[1.6] text-[#666666] m-0">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Area */}
            <div className="relative w-full h-[300px] lg:h-[350px] overflow-hidden rounded-[4px]">
              {assets.serverInfrastructure ? (
                <img
                  src={assets.serverInfrastructure}
                  alt="Infrastructure serveur T-Link"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#f5f5f5] flex items-center justify-center text-muted-foreground">
                  Image infrastructure indisponible
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationTLinkInfo;
