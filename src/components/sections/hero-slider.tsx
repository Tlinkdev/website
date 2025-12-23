"use client";

import React, { useState, useEffect } from "react";

interface SlideData {
  url: string;
  alt: string;
}

const slides: SlideData[] = [
  {
    url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1766483360541.png",
    alt: "Formation Technicien Installation Telecom Slide 1",
  },
  {
    url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1766483417624.png",
    alt: "Formation Technicien Installation Telecom Slide 2",
  },
];

const HeroSlider = ({ showHeader = true, asBackground = false }: { showHeader?: boolean, asBackground?: boolean }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (asBackground) {
    return (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.url}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#003d66]/90 to-[#007abf]/70" />
          </div>
        ))}
        
        {/* Navigation Dots for background mode */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center items-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white w-[30px]" : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className={`bg-white overflow-hidden ${showHeader ? 'pt-[120px] md:pt-[150px]' : 'pt-0'} pb-5`}>
      <div className={`${showHeader ? 'container mx-auto px-[15px] max-w-[1170px]' : ''}`}>
        {/* Main Heading */}
        {showHeader && (
          <div className="mb-0">
            <h1 className="text-[48px] font-extrabold text-[#333333] mb-2 uppercase leading-[1.2] tracking-tight">
              FORMATIONS
            </h1>
            <p className="text-[16px] text-[#666666] mb-8 font-normal">
              Les formations professionnelles : investissez dans votre avenir et développez vos compétences.
            </p>
          </div>
        )}

        {/* Slider Container */}
        <div className={`relative w-full aspect-[1140/600] md:aspect-[1170/650] bg-white group ${!showHeader ? 'rounded-none shadow-none border-0' : ''}`}>
          <div className={`relative w-full h-full overflow-hidden ${showHeader ? 'shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-[#eeeeee] rounded-sm' : ''}`}>
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img
                  src={slide.url}
                  alt={slide.alt}
                  className="w-full h-full object-contain md:object-cover"
                />
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center items-center space-x-2 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-[12px] h-[12px] rounded-full border-2 border-[#333333] transition-colors duration-300 ${
                  index === currentSlide ? "bg-[#333333]" : "bg-transparent hover:bg-gray-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Blue Banner Divider */}
      <div className="mt-12 w-full bg-[#007abf] py-12 px-4 md:px-0">
        <div className="container mx-auto max-w-[1170px]">
          <p className="text-white text-[16px] leading-[1.6] text-justify font-normal m-0">
            Les formations professionnelles sont une opportunité précieuse pour acquérir de nouvelles compétences et se perfectionner dans un domaine spécifique. Elles offrent aux individus la possibilité d’élargir leurs connaissances, d’améliorer leur employabilité et d’ouvrir de nouvelles perspectives de carrière. Que ce soit par le biais de cours en présentiel, d’ateliers pratiques ou de programmes en ligne, les formations professionnelles fournissent un enseignement spécialisé et adapté aux besoins du marché du travail. Les formations professionnelles couvrent une vaste gamme de domaines, allant de la gestion d’entreprise à la technologie de pointe, en passant par les métiers artisanaux et les compétences techniques. Elles sont dispensées par des formateurs qualifiés et expérimentés qui partagent leur expertise et leur savoir-faire avec les participants. Ces formations offrent également une occasion de réseautage et de partage d’expériences avec d’autres professionnels du même secteur. Que vous soyez déjà en poste et cherchez à renforcer vos compétences, en reconversion professionnelle ou simplement désireux d’explorer de nouvelles opportunités, les formations professionnelles sont un investissement précieux dans votre développement personnel et professionnel. Elles vous permettent de rester compétitif sur le marché du travail en évoluant constamment et en vous adaptant aux exigences changeantes de votre domaine. Explorez les différentes options de formations professionnelles disponibles et découvrez comment elles peuvent vous aider à atteindre vos objectifs et à réaliser votre plein potentiel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
