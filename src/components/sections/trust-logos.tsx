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

        <div className="relative mt-12 overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-white to-transparent" />
          <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-white to-transparent" />

          {/* Marquee Content */}
          <div className="flex w-fit animate-scroll gap-8 py-4 hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((partner, index) => (
              <div 
                key={`${partner.name}-${index}`}
                className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-8 py-4 shadow-sm transition-all duration-300 hover:border-[#2563EB] hover:shadow-md"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-full w-full object-contain opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle bottom border gradient */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-30" />
    </section>
  );
};

export default TrustLogos;
