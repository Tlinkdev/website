import React from 'react';

const TechnicalExpertise = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#2563eb]/80 relative overflow-hidden">
      {/* Subtle SVG Network Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+")`,
          backgroundRepeat: 'repeat'
        }}
      />
      
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2dd4bf]/50 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-heading font-bold text-white mb-6 leading-tight tracking-tight">
            Une Expertise Technique <span className="text-[#2dd4bf]">Inégalée</span>
          </h2>
          
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 font-sans">
            L&apos;expertise technique est dans l&apos;ADN de T-linK depuis sa création. 
            Nous avons compris très tôt que la qualité de l&apos;expérience de connexion 
            allait être la clé de notre développement. Les équipes techniques se sont 
            donc investies au fil des années pour offrir des technologies innovantes 
            en constante évolution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechnicalExpertise;