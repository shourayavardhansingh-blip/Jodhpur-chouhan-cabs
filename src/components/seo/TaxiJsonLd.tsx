import { siteConfig } from "@/data/siteConfig";

export function TaxiJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "TaxiService"],
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        description:
          "Jodhpur-based chauffeur-driven cab booking and Rajasthan tourism service with approximately 30 years of experience. Serving the entire state of Rajasthan and nearby states.",
        url: siteConfig.url,
        telephone: siteConfig.phoneTel,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          addressCountry: siteConfig.address.addressCountry,
        },
        areaServed: [
          {
            "@type": "State",
            name: "Rajasthan",
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        serviceType: [
          "Airport Pickup and Drop",
          "Railway Station Transfers",
          "Jodhpur Local Sightseeing",
          "Rajasthan Tour Packages",
          "Outstation Taxi Services",
          "Corporate Transportation",
          "Luxury Chauffeur-Driven Cars",
        ],
        availableLanguage: ["English", "Hindi"],
        providerMobility: "dynamic",
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.tagline,
        publisher: {
          "@id": `${siteConfig.url}/#business`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
