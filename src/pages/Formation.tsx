import React, { useEffect } from 'react';
import { Layout } from "@/components/layout/Layout";
import HeroSlider from '@/components/sections/hero-slider';
import StatisticsCounter from '@/components/sections/statistics-counter';
import TechnicianCourseDetails from '@/components/sections/technician-course-details';
import FormationTLinkInfo from '@/components/sections/formation-tlink-info';
import WhyChooseUs from '@/components/sections/why-choose-us';
import QualiopiSection from '@/components/sections/qualiopi-section';

export const Formation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50">
        {/* Hero Section with Slider Background */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden -mt-20">
          {/* Slider as Background */}
          <HeroSlider asBackground={true} />

          <div className="container mx-auto px-4 relative z-20 pt-32 lg:pt-40 pb-20">
            <div className="max-w-4xl">
              <h1 className="text-[40px] md:text-[56px] lg:text-[64px] font-extrabold text-white mb-6 uppercase leading-[1.1] tracking-tight">
                NOS FORMATIONS
              </h1>
              <p className="text-white/80 max-w-2xl text-lg md:text-xl leading-relaxed mb-8">
                Les formations professionnelles : investissez dans votre avenir et développez vos compétences avec T-Link.
              </p>
            </div>
          </div>

          {/* Bottom Gradient Transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-10" />
        </section>

        <main>
          <div className="container mx-auto px-4 -mt-10 relative z-30">
             {/* Stats can be moved here or kept below */}
             <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <StatisticsCounter />
             </div>
          </div>
          
          <div className="space-y-24 py-16">
            <TechnicianCourseDetails />
            <FormationTLinkInfo />
            <WhyChooseUs />
            <QualiopiSection />
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default Formation;
