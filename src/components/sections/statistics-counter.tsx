import React from 'react';

/**
 * StatisticsCounter component for the T-Link website.
 * Features a dark blue background with watermark icons and white typography.
 * Follows the visual hierarchy and styling from the provided high-level design.
 */
const StatisticsCounter: React.FC = () => {
  const stats = [
    {
      value: "1",
      label: "FORMATEUR",
      icon: (
        <svg
          className="absolute opacity-5 right-4 top-1/2 -translate-y-1/2 w-24 h-24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      value: "2",
      label: "MODULES DE FORMATION",
      icon: (
        <svg
          className="absolute opacity-5 right-4 top-1/2 -translate-y-1/2 w-24 h-24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      value: "15",
      label: "CLIENTS SATISFAITS",
      icon: (
        <svg
          className="absolute opacity-5 right-4 top-1/2 -translate-y-1/2 w-24 h-24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      value: "8",
      label: "PARTENAIRES",
      icon: (
        <svg
          className="absolute opacity-5 right-4 top-1/2 -translate-y-1/2 w-24 h-24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <polyline points="16 11 18 13 22 9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white">
      {/* Title Section */}
      <div className="container py-10 text-center">
        <h5 className="font-bold text-[18px] tracking-[2px] text-[#333333] mb-2 uppercase">
          QUELQUES CHIFFRES
        </h5>
        <h6 className="font-bold text-[12px] tracking-[3px] text-[#666666] uppercase">
          T-LINK
        </h6>
      </div>

      {/* Counters Section */}
      <div className="bg-[#0867ad] py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`relative px-8 py-10 flex flex-col items-center justify-center text-center text-white border-white/10 ${
                  index !== stats.length - 1 ? 'lg:border-r' : ''
                } ${index < 2 ? 'border-b md:border-b-0' : ''} ${
                  index === 1 ? 'md:border-r-0 lg:border-r' : ''
                }`}
              >
                {/* Large Background Icon Pattern (Watermark) */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full opacity-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform scale-[2.5]">
                      <svg
                        className="w-32 h-32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                      >
                         {/* Abstract background gear/circle pattern */}
                        <circle cx="12" cy="12" r="10" strokeDasharray="2 2" />
                        <circle cx="12" cy="12" r="6" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Counter Content */}
                <div className="relative z-10">
                  <span className="block text-[56px] font-extrabold leading-none mb-4">
                    {stat.value}
                  </span>
                  <span className="block text-[14px] font-bold tracking-wider uppercase">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsCounter;