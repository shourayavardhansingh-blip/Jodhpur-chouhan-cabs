import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { servicesData } from "@/data/servicesData";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore airport transfers, railway station pickups, Jodhpur sightseeing, Rajasthan tour packages, outstation taxis, corporate transport and luxury chauffeur services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="What We Offer"
        title="Our Chauffeur-Driven Services"
        subtitle="Dependable transportation tailored for families, Indian and international tourists, groups and corporate travellers across Rajasthan and nearby states."
        image="/images/destinations/jodhpur.jpg"
        imageAlt="Mehrangarh Fort in Jodhpur, Rajasthan"
        breadcrumb="Services"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          {servicesData.map((service, idx) => (
            <article
              key={service.id}
              id={service.slug}
              className="bg-white rounded-2xl overflow-hidden border border-sand shadow-sm hover:shadow-royal transition-shadow grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`relative h-64 lg:h-auto lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  style={{ objectPosition: service.imagePosition || "center" }}
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2.5 text-gold-dark mb-3">
                  <span className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-nav font-semibold uppercase tracking-[0.2em]">
                    Service 0{idx + 1}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-navy">
                  {service.title}
                </h2>
                <p className="text-charcoal-muted leading-relaxed mt-3">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-navy">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/book?type=${encodeURIComponent(service.journeyType)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-white font-nav text-sm font-semibold transition-colors"
                  >
                    Enquire Now <ArrowRight className="w-4 h-4 text-gold" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Jodhpur Chouhan Cabs, I would like to enquire about your "${service.title}" service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
