export const siteConfig = {
  name: "Jodhpur Chouhan Cabs",
  shortName: "Chouhan Cabs",
  legalName: "Jodhpur Chouhan Cabs",
  tagline: "Your Trusted Travel Partner in Rajasthan.",
  heroHeading: "Discover Rajasthan, Your Way.",
  heroSubheading:
    "Explore the royal heritage, colourful culture and breathtaking landscapes of Rajasthan with Jodhpur Chouhan Cabs. Enjoy comfortable chauffeur-driven journeys, personalised tours and reliable transportation backed by approximately 30 years of experience.",
  experienceYears: "30+",
  phone: "9414559010",
  phoneDisplay: "+91 94145 59010",
  phoneTel: "+919414559010",
  whatsapp: "+91 94145 59010",
  whatsappNumber: "919414559010",
  whatsappLink: "https://wa.me/919414559010",
  email: "Jodhpurchouhancabs@gmail.com",
  reservationsEmail: "Jodhpurchouhancabs@gmail.com",
  privacyEmail: "Jodhpurchouhancabs@gmail.com",
  websiteUrl: "https://www.chouhanjodhpurcabs.in", // Placeholder - update when domain is finalised
  url: "https://www.chouhanjodhpurcabs.in",
  headquarters: "Jodhpur, Rajasthan, India",
  operatingRegion: "Entire Rajasthan and nearby states",
  address: {
    display: "Jodhpur, Rajasthan, India",
    headOffice: "Jodhpur, Rajasthan, India",
    streetAddress: "Jodhpur", // Add exact office street address when available
    addressLocality: "Jodhpur",
    addressRegion: "Rajasthan",
    postalCode: "342001",
    addressCountry: "IN",
  },
  languages: ["Hindi", "English"],
  googleReviewUrl: "", // Add Google Business Profile review link when ready
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
    linkedin: "",
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
