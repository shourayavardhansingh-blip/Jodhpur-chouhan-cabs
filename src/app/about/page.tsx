import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Languages, HeartHandshake } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Jodhpur Chouhan Cabs brings approximately 30 years of experience in chauffeur-driven transportation across Rajasthan and nearby states.",
};

const timeline = [
  {
    era: "Foundation in Jodhpur",
    title: "Beginning Our Journey in the Blue City",
    text: "Started as a dedicated, Jodhpur-based chauffeur service focused on reliable local sightseeing, airport pickups and warm Marwari hospitality.",
  },
  {
    era: "Growing Across Rajasthan",
    title: "Connecting Forts, Lakes & Deserts",
    text: "Expanded beyond Jodhpur to serve Jaisalmer, Udaipur, Jaipur, Bikaner, Pushkar, Mount Abu and destinations across the entire state of Rajasthan.",
  },
  {
    era: "Welcoming Global Travellers",
    title: "Hosting Families, Groups & International Guests",
    text: "Built lasting trust with Indian families, corporate teams and international tourists through Hindi and English speaking chauffeurs and personalised pacing.",
  },
  {
    era: "Today — ~30 Years On",
    title: "Modern Fleet & Timeless Hospitality",
    text: "Operating a diverse chauffeur-driven fleet — from sedans and Innova Crysta SUVs to Tempo Travellers, luxury vehicles and group coaches — across Rajasthan and nearby states.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Jodhpur Chouhan Cabs"
        title="Three Decades of Experience, Thousands of Journeys and a Tradition of Hospitality."
        subtitle="Headquartered in Jodhpur, Rajasthan — proudly serving travellers throughout Rajasthan and nearby states."
        image="/images/gallery/gallery-07.webp"
        imageAlt="Jodhpur Chouhan Cabs fleet of white Innova Crystas in the Thar Desert"
        breadcrumb="About Us"
      />

      {/* Story Section */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-nav font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Our Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
              Your Trusted Travel Partner in Rajasthan.
            </h2>
            <p className="text-charcoal-muted leading-relaxed">
              Jodhpur Chouhan Cabs is a Jodhpur-based transportation and tourism
              company with approximately 30 years of experience in serving
              travellers.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              From local sightseeing and airport transfers to customised Rajasthan
              tours and long-distance journeys, we provide dependable
              chauffeur-driven transportation throughout Rajasthan and nearby
              states.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              Our aim is to make every journey comfortable, convenient and
              memorable through experienced drivers, a diverse vehicle fleet and
              genuine Rajasthani hospitality.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              {[
                { icon: MapPin, label: "Based in Jodhpur, Serving All Rajasthan" },
                { icon: ShieldCheck, label: "100% Chauffeur-Driven Fleet" },
                { icon: Languages, label: "Hindi & English Speaking Drivers" },
                { icon: HeartHandshake, label: "Indian & International Guests" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-white border border-sand"
                  >
                    <Icon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <span className="text-xs font-nav font-semibold text-navy leading-snug">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden shadow-royal border border-gold/30">
              <Image
                src="/images/authentic/gb-04.jpg"
                alt="Jodhpur Chouhan Cabs founder with traditional Rajasthani turban hosts"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                style={{ objectPosition: "center 20%" }}
                className="object-cover"
              />
            </div>
            <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden shadow-royal border border-gold/30 mt-6">
              <Image
                src="/images/authentic/gb-01.jpg"
                alt="Smiling international traveller riding comfortably with our chauffeur"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                style={{ objectPosition: "center 20%" }}
                className="object-cover"
              />
            </div>
            <div className="relative h-56 sm:h-64 col-span-2 rounded-xl overflow-hidden shadow-royal border border-gold/30">
              <Image
                src="/images/authentic/gb-03.jpg"
                alt="International family welcomed by Jodhpur Chouhan Cabs beside tour vehicles"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectPosition: "center 22%" }}
                className="object-cover"
              />
            </div>
            <div className="relative h-52 rounded-xl overflow-hidden shadow-royal border border-gold/30">
              <Image
                src="/images/gallery/gallery-08.webp"
                alt="Jodhpur Chouhan Cabs white SUV fleet lined up in Jodhpur"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                style={{ objectPosition: "center 55%" }}
                className="object-cover"
              />
            </div>
            <div className="relative h-52 rounded-xl overflow-hidden shadow-royal border border-gold/30">
              <Image
                src="/images/authentic/gb-06.jpg"
                alt="International guests with chauffeur at a Rajasthan hill resort"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                style={{ objectPosition: "center 22%" }}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-white border-y border-sand/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Journey"
            title="Built on Trust Over Three Decades"
            subtitle="Every journey shapes our commitment to safety, comfort and warm hospitality."
          />
          <div className="space-y-6">
            {timeline.map((step, i) => (
              <div
                key={step.era}
                className="flex flex-col sm:flex-row gap-4 sm:gap-8 p-6 rounded-xl bg-ivory border border-sand"
              >
                <div className="sm:w-48 shrink-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-nav font-semibold">
                    0{i + 1} · {step.era}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed mt-1.5">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-bold uppercase tracking-wider transition-colors"
            >
              Book Your Rajasthan Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
