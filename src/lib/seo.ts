// Helpers de Schema.org (JSON-LD) para SEO técnico.
// Se inyectan en el <head> vía <script type="application/ld+json">.

export const siteConfig = {
  name: "Propósito 180",
  url: "https://www.proposito180.cl",
  description:
    "Digital Growth AI: transformamos tecnología en oportunidades de negocio. Captación de clientes, CRM e inteligencia artificial para pymes en Chile.",
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: ["https://www.linkedin.com/company/proposito180"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Nueva Providencia 1881, Of. 201",
      addressLocality: "Providencia",
      addressRegion: "Región Metropolitana",
      addressCountry: "CL",
    },
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Consultoría de transformación digital y marketing con IA",
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    name: "Digital Growth AI",
    description: siteConfig.description,
  };
}
