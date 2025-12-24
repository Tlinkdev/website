import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const partnersData = [
  {
    name: 'Cisco Meraki',
    src: 'https://logo.clearbit.com/meraki.com?size=200',
    category: 'Réseau & Sécurité',
    description: 'Leader mondial des solutions de réseau gérées dans le cloud.'
  },
  {
    name: 'Ruckus',
    src: '/partners/ruckus.svg',
    category: 'Wi-Fi Professionnel',
    description: 'Spécialiste des infrastructures réseau filaires et sans fil.'
  },
  {
    name: 'Aerohive',
    src: '/partners/aerohive.svg',
    category: 'Cloud Networking',
    description: 'Pionnier des solutions Wi-Fi sans contrôleur gérées par le cloud.'
  },
  {
    name: 'Ascom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/ascom-1766588014561.png?width=800&height=800&resize=contain',
    category: 'Communication Santé',
    description: 'Solutions de communication mobile et de flux de travail.'
  },
  {
    name: 'Google Cloud',
    src: '/partners/google.svg',
    category: 'Cloud & Collaboration',
    description: 'Solutions cloud et outils de collaboration pour entreprises.'
  },
  {
    name: 'Yealink',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/PARTENAIRE-5-1766588014609.jpg?width=800&height=800&resize=contain',
    category: 'Terminaux IP',
    description: 'Fournisseur mondial de solutions de terminal de communication unifiée.'
  },
  {
    name: 'Fortinet',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1766588478658.png?width=8000&height=8000&resize=contain',
    category: 'Cybersécurité',
    description: 'Solutions de cybersécurité larges, intégrées et automatisées.'
  },
  {
    name: 'Samsung',
    src: '/partners/samsung.svg',
    category: 'Mobilité',
    description: 'Leader technologique en terminaux mobiles et affichage.'
  },
  {
    name: 'Mitel',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/mitel-1766588014568.png?width=800&height=800&resize=contain',
    category: 'Téléphonie IP',
    description: 'Expert en communications d\'entreprise et collaboration.'
  },
  {
    name: 'Alcatel-Lucent',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/alcatel-lucent-1766588014726.jpg?width=800&height=800&resize=contain',
    category: 'Infrastructures Télécom',
    description: 'Solutions de réseau et de communication pour entreprises.'
  },
  {
    name: 'Kosc Telecom',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/kosc-1766588014548.png?width=800&height=800&resize=contain',
    category: 'Opérateur de Gros',
    description: 'Réseau de connectivity très haut débit pour entreprises.'
  },
  {
    name: 'OVHcloud',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/OVH-1766588014616.png?width=800&height=800&resize=contain',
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
                  <div className="h-24 w-full flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 p-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <img
                      src={partner.src}
                      alt={partner.name}
                      className="max-h-[80%] max-w-[80%] object-contain"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src.includes('clearbit')) {
                          // Try Google favicon service as secondary fallback
                          const domain = partner.src.split('logo.clearbit.com/')[1]?.split('?')[0] || 'google.com';
                          target.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
                        } else if (target.src.includes('favicons')) {
                          // Final fallback to UI Avatars
                          target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(partner.name)}&background=f1f5f9&color=2563eb&bold=true&size=200`;
                        }
                      }}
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