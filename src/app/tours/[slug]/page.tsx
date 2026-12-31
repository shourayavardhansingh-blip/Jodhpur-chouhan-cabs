import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Route, Check, MessageCircle, Car, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { tourPackagesData, getTourBySlug } from "@/data/tourPackagesData";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function generateStaticParams() {
  return tourPackagesData.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const tour = getTourBySlug(params.slug);
  if (!tour) return { title: "Tour Package Not Found" };
  return {
    title: tour.title,
    description: `${tour.overview} Route: ${tour.route}. Request a personalised quote from Jodhpur Chouhan Cabs.`,
  };
}

export default function TourDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const tour = getTourBySlug(params.slug);
  if (!tour) notFound();

  return (
    <>
      <PageBanner
        eyebrow={tour.category}
        title={tour.title}
        subtitle={tour.subtitle}
        image={tour.image}
        imageAlt={tour.imageAlt}
        breadcrumb={tour.title}
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={tour.image}
                  alt={tour.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap gap-3 text-xs font-nav">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-sand text-navy font-semibold">
                    <Clock className="w-3.5 h-3.5 text-gold-dark" />
                    {tour.suggestedDuration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-sand text-navy font-semibold">
                    <Route className="w-3.5 h-3.5 text-gold-dark" />
                    {tour.route}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-navy">
                  Tour Overview
                </h2>
                <p className="text-charcoal-muted leading-relaxed">
                  {tour.overview}
                </p>
                <div className="pt-2">
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {tour.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-navy">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Suggested Itinerary */}
            <div>
              <h2 className="font-serif text-3xl font-semibold text-navy mb-5">
                Suggested Itinerary (Fully Customisable)
              </h2>
              <div className="space-y-4">
                {tour.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="bg-white rounded-xl border border-sand p-5 sm:p-6 flex flex-col sm:flex-row gap-3 sm:gap-6"
                  >
                    <div className="sm:w-32 shrink-0">
                      <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-nav font-semibold">
                        {step.day}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {step.title}
                      </h3>
                      <p className="text-sm text-charcoal-muted leading-relaxed mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quote Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-navy text-white rounded-2xl border border-gold/40 p-6 space-y-5 sticky top-28">
              <div>
                <p className="text-xs font-nav uppercase tracking-[0.2em] text-gold font-semibold">
                  Request a Quote
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-1">
                  Personalised Tour Pricing
                </h3>
                <p className="text-sm text-sand-light/85 mt-2">
                  Fare depends on travel dates, number of days, route stops and selected
                  vehicle category. We provide honest, custom quotes — never fabricated rates.
                </p>
              </div>

              <div className="pt-3 border-t border-white/15">
                <p className="text-xs font-nav font-semibold uppercase tracking-wider text-sand mb-2">
                  Recommended Vehicles
                </p>
                <div className="flex flex-wrap gap-2">
                  {tour.recommendedVehicles.map((v) => (
                    <span
                      key={v}
                      className="px-3 py-1 rounded-full bg-white/10 border border-gold/30 text-xs font-nav text-white"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href={`/book?type=${encodeURIComponent("Rajasthan tour package")}&drop=${encodeURIComponent(
                    tour.title
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <Car className="w-4 h-4" />
                  Request a Quote
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Jodhpur Chouhan Cabs, I would like a quote for the "${tour.title}" (${tour.suggestedDuration}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Quote
                </a>
                <Link
                  href="/tours"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-nav text-sand hover:text-gold transition-colors"
                >
                  Back to All Packages <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
