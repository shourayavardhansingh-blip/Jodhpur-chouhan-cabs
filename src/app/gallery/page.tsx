import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";

export const metadata: Metadata = {
  title: "Customer Gallery",
  description:
    "View authentic photographs of Jodhpur Chouhan Cabs vehicles, chauffeurs, international guests, cultural village tours and Rajasthan destinations.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Authentic Photography"
        title="Customer & Fleet Gallery"
        subtitle="Real moments captured with our travellers, chauffeur-driven fleet, cultural village tours and iconic destinations across Rajasthan."
        image="/images/gallery/gallery-08.webp"
        imageAlt="Jodhpur Chouhan Cabs fleet lineup in Jodhpur"
        breadcrumb="Gallery"
      />
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GalleryLightbox />
        </div>
      </section>
    </>
  );
}
