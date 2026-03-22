import Layout from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import HeroHome from "@/components/home/HeroHome";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import WhyUs from "@/components/home/WhyUs";
import DistinguishSection from "@/components/home/DistinguishSection";
import ProcessSteps from "@/components/home/ProcessSteps";
import PricingCards from "@/components/home/PricingCards";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CtaBlock from "@/components/home/CtaBlock";

const Index = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ALTÉRA Digital Studio",
    "url": "https://altera.fr",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://altera.fr/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>ALTÉRA — Agence Web Grand Est | Création de Sites Internet</title>
        <meta name="description" content="ALTÉRA est une agence web spécialisée dans la création de sites internet sur-mesure pour artisans, commerçants et PME du Grand Est. Sites vitrines et e-commerce performants." />
        <meta name="keywords" content="agence web Grand Est, création site internet, site vitrine artisan, site e-commerce PME, agence web Reims, création site web sur-mesure, refonte site web" />
        <link rel="canonical" href="https://altera.fr" />
        <meta property="og:title" content="ALTÉRA — Agence Web Grand Est | Création de Sites Internet" />
        <meta property="og:description" content="Création de sites web sur-mesure pour artisans et PME du Grand Est. Prix fixe, livraison rapide, design unique et optimisé SEO." />
        <meta property="og:url" content="https://altera.fr" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://altera.fr/og-image.jpg" />
        <meta property="og:site_name" content="ALTÉRA Digital Studio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ALTÉRA — Agence Web Grand Est" />
        <meta name="twitter:description" content="Création de sites web sur-mesure pour artisans et PME du Grand Est. Prix fixe, livraison rapide, design unique et optimisé SEO." />
        <meta name="twitter:image" content="https://altera.fr/og-image.jpg" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <HeroHome />
      <ServicesShowcase />
      <WhyUs />
      <DistinguishSection />
      <ProcessSteps />
      <PricingCards />
      <TestimonialsSection />
      <CtaBlock />
    </Layout>
  );
};

export default Index;
