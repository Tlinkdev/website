import billionaireCall from "@/assets/partners/billionaire-call.png";
import notairesFrance from "@/assets/partners/notaires-france.png";
import ordreAvocats from "@/assets/partners/ordre-avocats.png";
import isleAuxFleurs from "@/assets/partners/isle-aux-fleurs.png";
import mfr from "@/assets/partners/mfr.png";
import groupeEvidence from "@/assets/partners/groupe-evidence.png";
import renault from "@/assets/partners/renault.png";
import ramsaySante from "@/assets/partners/ramsay-sante.png";

const partners = [
  { name: "Billionaire Call", logo: billionaireCall },
  { name: "Notaires de France", logo: notairesFrance },
  { name: "Ordre des Avocats", logo: ordreAvocats },
  { name: "L'Isle aux Fleurs EHPAD", logo: isleAuxFleurs },
  { name: "MFR", logo: mfr },
  { name: "Groupe Evidence", logo: groupeEvidence },
  { name: "Renault", logo: renault },
  { name: "Ramsay Santé", logo: ramsaySante },
];

export const PartnersCarousel = () => {
  return (
    <section className="py-16 bg-surface-subtle overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-4">
          Ils Nous Font Confiance
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </div>

      {/* Carousel container */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface-subtle to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface-subtle to-transparent z-10" />
        
        {/* Scrolling track */}
        <div className="flex animate-scroll">
          {/* First set of logos */}
          {partners.map((partner, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center h-24 w-48"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-16 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {partners.map((partner, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center h-24 w-48"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-16 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
