import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Route } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { CustomTourBuilder } from "@/components/tours/CustomTourBuilder";
import { tourPackagesData } from "@/data/tourPackagesData";

export const metadata: Metadata = {
  title: "Rajasthan Tour Packages",
  description:
    "Explore private chauffeur-driven Rajasthan tour packages: Jodhpur local sightseeing, Jaisalmer, Udaipur, Jaipur, Heritage, Desert & Customised Rajasthan tours.",
};

export default function ToursPage() {
  return (
    <>
      <PageBanner
        eyebrow="Private Chauffeur-Driven Circuits"
        title="Rajasthan Tour Packages"
        subtitle="Thoughtfully paced itineraries with no fabricated prices — choose a suggested route or build your own and request a personalised quote."
        image="/images/destinations/jaipur.jpg"
        imageAlt="Amber Fort in Jaipur, Rajasthan"
        breadcrumb="Tour Packages"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tourPackagesData.map((tour) => (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/70 shadow-sm hover:shadow-royal-lg transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    style={{ objectPosition: tour.imagePosition || "center" }}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/85 text-gold text-[10px] font-nav font-semibold uppercase tracking-wider border border-gold/30">
                    {tour.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="font-serif text-2xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                    {tour.title}
                  </h2>
                  <p className="text-xs font-nav text-gold-dark mt-0.5">
                    {tour.subtitle}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs font-nav text-charcoal-muted">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      {tour.suggestedDuration}
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Route className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" />
                      <span>{tour.route}</span>
                    </p>
                  </div>
                  <p className="text-sm text-charcoal-muted mt-3 line-clamp-2 flex-1">
                    {tour.overview}
                  </p>
                  <span className="mt-4 pt-3 border-t border-sand/70 text-xs font-nav font-bold uppercase tracking-wider text-navy inline-flex items-center gap-1.5 group-hover:text-gold-dark">
                    View Itinerary &amp; Request Quote
                    <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive Custom Tour Builder */}
          <CustomTourBuilder />
        </div>
      </section>
    </>
  );
}
