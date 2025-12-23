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
        {/* Hero Section Header */}
        <div className="bg-gradient-to-r from-tlink-blue to-tlink-dark-blue text-white -mt-20 pt-32 lg:pt-40 pb-20">
          <div className="container mx-auto px-4">
            <h1 className="text-[48px] font-extrabold mb-4 uppercase leading-[1.2] tracking-tight">
              NOS FORMATIONS
            </h1>
            <p className="text-blue-100 max-w-2xl text-lg mb-8">
              Les formations professionnelles : investissez dans votre avenir et développez vos compétences avec T-Link.
            </p>
          </div>
        </div>

        <main className="-mt-12">
          <div className="container mx-auto px-4">
             {/* Integrated Hero Slider with shadow and rounded corners */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
              <HeroSlider showHeader={false} />
            </div>
          </div>
          
          <div className="mt-16">
            <StatisticsCounter />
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
