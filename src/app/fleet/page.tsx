import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { FleetBrowser } from "@/components/fleet/FleetBrowser";

export const metadata: Metadata = {
  title: "Our Fleet",
  description:
    "Explore our chauffeur-driven fleet: Sedans, SUVs, Toyota Innova Crysta, 9 to 20-seater Tempo Travellers, luxury cars, heritage vehicles and tourist coaches.",
};

export default function FleetPage() {
  return (
    <>
      <PageBanner
        eyebrow="Diverse Chauffeur-Driven Fleet"
        title="Our Fleet"
        subtitle="Well-maintained, air-conditioned vehicles suited for solo travellers, families, corporate delegations and large groups across Rajasthan and nearby states."
        image="/images/gallery/gallery-07.webp"
        imageAlt="Five white Toyota Innova Crysta cabs of Jodhpur Chouhan Cabs at the Thar Desert dunes"
        breadcrumb="Our Fleet"
      />
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FleetBrowser />
          <p className="text-center text-xs text-charcoal-muted mt-10 max-w-2xl mx-auto">
            Note: All vehicles are chauffeur-driven. Specific models and availability vary by
            date and route. Contact us directly for a personalised quote.
          </p>
        </div>
      </section>
    </>
  );
}
