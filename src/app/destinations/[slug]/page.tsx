import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  ArrowRight,
  Check,
  MessageCircle,
  Car,
} from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  destinationsData,
  getDestinationBySlug,
} from "@/data/destinationsData";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function generateStaticParams() {
  return destinationsData.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const dest = getDestinationBySlug(params.slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} Taxi & Tour Services`,
    description: `Book chauffeur-driven cabs for ${dest.name}, Rajasthan. Explore ${dest.attractions
      .map((a) => a.name)
      .join(", ")} with Jodhpur Chouhan Cabs.`,
  };
}

export default function DestinationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const dest = getDestinationBySlug(params.slug);
  if (!dest) notFound();

  const related = dest.relatedSlugs
    .map((s) => getDestinationBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <PageBanner
        eyebrow={dest.region}
        title={dest.name}
        subtitle={dest.tagline}
        image={dest.image}
        imageAlt={dest.imageAlt}
        breadcrumb={dest.name}
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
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
                    Suggested Duration: {dest.suggestedDuration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-sand text-navy font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                    {dest.distanceNote}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-navy">
                  About {dest.name}
                </h2>
                <p className="text-charcoal-muted leading-relaxed">
                  {dest.introduction}
                </p>
              </div>
            </div>

            {/* Key Attractions */}
            <div>
              <h2 className="font-serif text-3xl font-semibold text-navy mb-5">
                Key Tourist Attractions in {dest.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.attractions.map((attr, idx) => (
                  <div
                    key={attr.name}
                    className="bg-white p-5 rounded-xl border border-sand shadow-sm"
                  >
                    <span className="text-[11px] font-nav font-semibold text-gold-dark uppercase tracking-wider">
                      Highlight 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-navy mt-1">
                      {attr.name}
                    </h3>
                    <p className="text-sm text-charcoal-muted mt-1.5 leading-relaxed">
                      {attr.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Destinations */}
            {related.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-5">
                  Related Rajasthan Destinations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/destinations/${r.slug}`}
                      className="group bg-white rounded-xl overflow-hidden border border-sand hover:border-gold transition-all"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <Image
                          src={r.image}
                          alt={r.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 22vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-gold-dark">
                          {r.name}
                        </h3>
                        <p className="text-xs text-charcoal-muted mt-0.5">
                          {r.suggestedDuration}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Booking CTA */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-navy text-white rounded-2xl border border-gold/40 p-6 space-y-5 sticky top-28">
              <div>
                <p className="text-xs font-nav uppercase tracking-[0.2em] text-gold font-semibold">
                  Chauffeur-Driven Cabs
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-1">
                  Book a Cab for {dest.name}
                </h3>
                <p className="text-sm text-sand-light/85 mt-2">
                  Available in Sedan, SUV, Innova Crysta, Tempo Traveller, Luxury
                  Vehicles &amp; Coaches.
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/15">
                <p className="text-xs font-nav font-semibold uppercase tracking-wider text-sand">
                  Available Services
                </p>
                {dest.availableServices.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-white">
                    <Check className="w-4 h-4 text-gold shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href={`/book?drop=${encodeURIComponent(dest.name)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <Car className="w-4 h-4" />
                  Request a Quote
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Jodhpur Chouhan Cabs, I would like to enquire about booking a cab to visit ${dest.name}, Rajasthan.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp for {dest.name}
                </a>
                <Link
                  href="/destinations"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-nav text-sand hover:text-gold transition-colors"
                >
                  View All Destinations <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
