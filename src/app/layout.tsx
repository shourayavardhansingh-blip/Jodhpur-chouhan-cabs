import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { TaxiJsonLd } from "@/components/seo/TaxiJsonLd";
import { siteConfig } from "@/data/siteConfig";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102747",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Jodhpur Chouhan Cabs | Rajasthan Cab Booking & Tour Service",
    template: "%s | Jodhpur Chouhan Cabs",
  },
  description:
    "Jodhpur-based chauffeur-driven cab booking and Rajasthan tourism service with approximately 30 years of experience. Serving entire Rajasthan and nearby states.",
  keywords: [
    "Jodhpur Chouhan Cabs",
    "Jodhpur Taxi Service",
    "Rajasthan Taxi Service",
    "Rajasthan Cab Booking",
    "Rajasthan Tour Packages",
    "Jodhpur Car Rental",
    "Rajasthan Sightseeing Taxi",
    "Rajasthan Chauffeur Service",
    "Jodhpur to Jaisalmer Taxi",
    "Jodhpur to Udaipur Taxi",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Jodhpur Chouhan Cabs | Discover Rajasthan, Your Way.",
    description:
      "Chauffeur-driven cabs, airport transfers, local sightseeing and customised Rajasthan tours backed by approximately 30 years of experience.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/gallery/gallery-07.webp",
        width: 1200,
        height: 800,
        alt: "Jodhpur Chouhan Cabs fleet at the Thar Desert dunes in Rajasthan",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased">
          <TaxiJsonLd />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
      </body>
    </html>
  );
}
