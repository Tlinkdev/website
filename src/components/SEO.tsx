import React from 'react';
import { Helmet } from 'react-helmet-async';

import logo from "@/assets/logo-tlink.png";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
    ogType?: string;
    ogImage?: string;
    structuredData?: object;
  }
  
  export const SEO = ({ 
    title, 
    description, 
    canonical, 
    ogType = 'website',
    ogImage = logo,
    structuredData
  }: SEOProps) => {
  const siteTitle = 'T-Link Network Operateur';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const defaultDescription = "T-Link Network Operateur : Votre partenaire en télécommunications d'entreprise. Fibre optique, VoIP, Standard téléphonique hébergé et solutions de communication unifiée.";
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteTitle} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description || defaultDescription} />
        <meta name="twitter:image" content={ogImage} />

        {/* Structured Data */}
        {structuredData && (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )}
      </Helmet>
    );
  };
