import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const partnersData = [
  {
    name: 'Cisco Meraki',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_cisco_meraki-1.svg',
    category: 'Réseau & Sécurité',
    description: 'Leader mondial des solutions de réseau gérées dans le cloud.'
  },
  {
    name: 'Ruckus',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logos_ruckus-2.svg',
    category: 'Wi-Fi Professionnel',
    description: 'Spécialiste des infrastructures réseau filaires et sans fil.'
  },
  {
    name: 'Aerohive',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_20Aerohive_Networks-3.svg',
    category: 'Cloud Networking',
    description: 'Pionnier des solutions Wi-Fi sans contrôleur gérées par le cloud.'
  },
  {
    name: 'Ascom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-1-3.png',
    category: 'Communication Santé',
    description: 'Solutions de communication mobile et de flux de travail.'
  },
  {
    name: 'Google',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_google-4.svg',
    category: 'Cloud & Collaboration',
    description: 'Solutions cloud et outils de collaboration pour entreprises.'
  },
  {
    name: 'Yealink',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-2-6.png',
    category: 'Terminaux IP',
    description: 'Fournisseur mondial de solutions de terminal de communication unifiée.'
  },
  {
    name: 'Fortinet',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-4-7.jpg',
    category: 'Cybersécurité',
    description: 'Solutions de cybersécurité larges, intégrées et automatisées.'
  },
  {
    name: 'Samsung',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/svgs/logo_samsung-5.svg',
    category: 'Mobilité',
    description: 'Leader technologique en terminaux mobiles et affichage.'
  },
  {
    name: 'Mitel',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/images_5.png',
    category: 'Téléphonie IP',
    description: 'Expert en communications d\'entreprise et collaboration.'
  },
  {
    name: 'Alcatel-Lucent',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-7-9.png',
    category: 'Infrastructures Télécom',
    description: 'Solutions de réseau et de communication pour entreprises.'
  },
  {
    name: 'Kosc Telecom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/logo_kosc_telecom-width_160_name_logo_kosc_telecom-8.png',
    category: 'Opérateur de Gros',
    description: 'Réseau de connectivité très haut débit pour entreprises.'
  },
  {
    name: 'OVH',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b1e7e534-7b32-4e3d-af17-4697e8bd551c-tlinkoperateur-com/assets/images/PARTENAIRE-5-4.jpg',
    category: 'Cloud & Hébergement',
    description: 'Leader européen du cloud et des infrastructures internet.'
  },
];

const PartnersGrid = () => {
  return (
    <section className="bg-slate-50 py-24 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0f172a] to-transparent" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Nos partenaires <span className="text-[#2563eb]">technologiques</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Nous sélectionnons nos partenaires pour leur fiabilité, leur capacité d'innovation et leur engagement envers l'excellence opérationnelle.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="h-1 w-12 bg-[#2563eb] rounded-full" />
            <div className="h-1 w-4 bg-[#2dd4bf] rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {partnersData.map((partner, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="h-20 flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-3">
                  {partner.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{partner.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  {partner.description}
                </p>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-1 bg-[#2563eb] mx-auto rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action section */}
        <div className="mt-24 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#2563eb] to-[#1e40af] overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Envie de devenir partenaire ou d'en savoir plus sur nos solutions ?
              </h3>
              <p className="text-blue-100">
                Nos experts sont à votre disposition pour vous accompagner dans le choix des meilleures technologies pour votre entreprise.
              </p>
            </div>
            <Link 
              to="/contact?subject=Devenir%20partenaire" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2563eb] font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl group-hover:scale-105 active:scale-95"
            >
              Nous contacter
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersGrid;