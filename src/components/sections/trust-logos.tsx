import React from 'react';

const partners = [
  {
    name: 'Notaires de France',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/icons/notaires-france-D4am974L-1.png',
  },
  {
    name: 'Ordre des Avocats',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/ordre-avocats-BU4GZ9I6-5.png',
  },
  {
    name: "L'Isle aux Fleurs",
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/isle-aux-fleurs-B8YaK9Cb-6.png',
  },
  {
    name: 'MFR',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/icons/mfr-B9kn3mjR-2.png',
  },
  {
    name: 'Groupe Evidence',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/groupe-evidence-Cib3iwpJ-7.png',
  },
  {
    name: 'Renault',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/images/renault-C5PKABVT-8.png',
  },
  {
    name: 'Ramsay Santé',
    logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-t-link-operateur-vercel-app/assets/icons/ramsay-sante-Bqr_JsuB-3.png',
  },
];

const TrustLogos = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-[2.5rem] font-bold font-heading leading-tight text-[#0F172A] mb-4">
            Ils Nous Font <span className="text-[#2563EB]">Confiance</span>
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto font-sans">
            Des entreprises de toutes tailles nous font confiance pour leurs télécommunications
          </p>
        </div>

        <div className="relative mt-8">
          <div className="flex animate-scroll whitespace-nowrap gap-12 w-max">
            {[...partners, ...partners].map((partner, index) => (
              <div 
                key={partner.name + index}
                className="inline-flex items-center justify-center bg-white border border-[#E2E8F0] rounded-xl px-10 py-6 h-28 w-52 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 shrink-0"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="transition-all duration-500 object-contain w-full h-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Masking gradients for smooth entry/exit */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </div>

      {/* Subtle bottom border gradient */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-30" />
    </section>
  );
};

export default TrustLogos;
