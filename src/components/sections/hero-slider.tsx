"use client";

import React, { useState, useEffect } from "react";
import { ChevronRight, Play } from "lucide-react";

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

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-[80px]">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-105" : "opacity-0 scale-100"
            } transition-transform duration-[10000ms]`}
          >
            <div className="absolute inset-0 bg-black/60 z-10" /> {/* Overlay for readability */}
            <img
              src={slide.url}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium mb-6 backdrop-blur-md border border-blue-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>Investissez dans votre avenir</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 uppercase leading-tight tracking-tight">
            FORMATIONS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              PROFESSIONNELLES
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-light max-w-2xl leading-relaxed">
            Développez vos compétences avec T-LINK. Nos formations spécialisées vous préparent aux métiers de demain dans les télécoms et les réseaux.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-all duration-300 flex items-center justify-center group shadow-lg shadow-blue-600/30">
              Découvrir nos formations
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 rounded-lg font-bold transition-all duration-300 flex items-center justify-center">
              Nous contacter
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce mt-1"></div>
        </div>
      </div>

      {/* Slide Navigation Dots */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`group relative h-12 w-1 flex items-center`}
            aria-label={`Aller à la slide ${index + 1}`}
          >
            <div className={`h-full w-full transition-all duration-500 ${
              index === currentSlide ? "bg-blue-500 w-1.5" : "bg-white/30 group-hover:bg-white/50"
            }`} />
            {index === currentSlide && (
              <span className="absolute right-4 text-white text-xs font-bold tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                0{index + 1}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Stats Quick View (Bottom Bar) */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent pt-20 pb-10 z-10 hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-4 gap-8">
            <div className="border-l-2 border-blue-500 pl-4">
              <p className="text-white font-bold text-2xl">35h</p>
              <p className="text-gray-400 text-sm">Durée Formation</p>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <p className="text-white font-bold text-2xl">2380€</p>
              <p className="text-gray-400 text-sm">Coût Formation</p>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <p className="text-white font-bold text-2xl">100%</p>
              <p className="text-gray-400 text-sm">Accompagnement</p>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <p className="text-white font-bold text-2xl">Qualiopi</p>
              <p className="text-gray-400 text-sm">Certifié État</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
