import React from 'react';

const TechnicianCourseDetails: React.FC = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-[15px] max-w-[1170px]">
        <div className="flex flex-col lg:flex-row border border-[#eeeeee] rounded-[8px] overflow-hidden bg-white shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
          {/* Left Side: Content */}
          <div className="w-full lg:w-[60%] p-[30px] lg:p-[40px]">
            <h3 className="text-[22px] font-bold text-[#333333] uppercase leading-[1.3] mb-[25px]">
              TECHNICIEN INSTALLATION TELECOM ET RESEAU: Notion de base sur la programmation et la mise en place technique de système de communication.
            </h3>

            {/* Info Icons Bar */}
            <div className="flex flex-wrap items-center gap-x-[30px] gap-y-[15px] border border-[#eeeeee] rounded-[4px] p-[15px] mb-[30px]">
              <div className="flex items-center gap-x-[8px]">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_time-1.svg" 
                  alt="Time icon" 
                  width={20} 
                  height={20} 
                />
                <span className="text-[#666666] text-[15px] font-medium">35 h</span>
              </div>
              <div className="flex items-center gap-x-[8px]">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_euro-2.svg" 
                  alt="Price icon" 
                  width={20} 
                  height={20} 
                />
                <span className="text-[#666666] text-[15px] font-medium">2380€</span>
              </div>
              <div className="flex items-center gap-x-[8px]">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_participant-3.svg" 
                  alt="Participants icon" 
                  width={22} 
                  height={20} 
                />
                <span className="text-[#666666] text-[15px] font-medium">1-12</span>
              </div>
              <div className="ml-auto">
                <span className="text-[#666666] text-[14px]">Contact référent : <span className="font-bold">TAZIR KARIM</span></span>
              </div>
            </div>

            {/* Detailed Info */}
            <div className="space-y-[20px]">
              <div>
                <h4 className="text-[#007abf] text-[14px] font-bold uppercase mb-[5px]">Public concerné :</h4>
                <p className="text-[#666666] text-[15px] leading-[1.6]">
                  Toute personne ayant un attrait pour l’IT et/ou voulant évolué dans le domaine de la technique télécom.
                </p>
              </div>

              <div>
                <h4 className="text-[#007abf] text-[14px] font-bold uppercase mb-[5px]">Prérequis :</h4>
                <p className="text-[#666666] text-[15px] leading-[1.6]">
                  Langue française
                </p>
              </div>

              <div>
                <h4 className="text-[#007abf] text-[14px] font-bold uppercase mb-[5px]">Objectifs :</h4>
                <p className="text-[#666666] text-[15px] leading-[1.6]">
                  Devenir technicien d’ installation télécom et réseau, savoir administrer un système de communication, savoir raccorder un Système télécom en entreprise.
                </p>
              </div>
            </div>

            {/* Certificate Box */}
            <div className="mt-[35px] bg-[#f5f5f5] rounded-[24px] p-[20px] text-center border border-transparent">
               <div className="flex justify-center mb-[10px]">
                  <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/Icon_Certificat_aptitude-4.svg" 
                    alt="Certificate icon" 
                    width={24} 
                    height={24} 
                  />
               </div>
               <p className="text-[#333333] text-[14px] font-bold uppercase m-0 leading-[1.4]">
                 ATTESTATION DES ACQUIS TECHNICIEN TELECOM OBTENTION DE CERTIFICAT TECHNIQUE
               </p>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="w-full lg:w-[40%] relative min-h-[300px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/photo1-8.jpeg"
              alt="Technicien installation télécom et réseau"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicianCourseDetails;
