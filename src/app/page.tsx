import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Wind,
  ShieldCheck,
  Award,
  MapPin,
  Globe,
  Car,
  HeartHandshake,
  MessageCircle,
  Phone,
  Sliders,
  Languages,
  Navigation,
  Star,
  Briefcase,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { servicesData } from "@/data/servicesData";
import { fleetVehicles } from "@/data/fleetData";
import { destinationsData } from "@/data/destinationsData";
import { tourPackagesData } from "@/data/tourPackagesData";
import { galleryItems } from "@/data/galleryData";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

const whyChooseUsItems = [
  { icon: Award, title: "Approximately 30 Years of Experience", desc: "Three decades of serving Indian and international travellers with steady dedication." },
  { icon: MapPin, title: "Jodhpur-Based Local Expertise", desc: "Deep local knowledge of Jodhpur, Marwar routes, viewpoints and heritage gems." },
  { icon: Navigation, title: "Services Throughout Rajasthan", desc: "Seamless transportation across Jaipur, Jaisalmer, Udaipur, Bikaner, Pushkar & beyond." },
  { icon: Globe, title: "Nearby-State Transportation", desc: "Dependable long-distance highway cabs extending to neighbouring states." },
  { icon: ShieldCheck, title: "Professional Chauffeurs", desc: "Courteous, experienced drivers dedicated to safe, calm and punctual journeys." },
  { icon: Car, title: "Multiple Vehicle Categories", desc: "Sedans, SUVs, Innova Crysta, Tempo Travellers, luxury, heritage & group coaches." },
  { icon: Briefcase, title: "Comfortable Travel", desc: "Clean, air-conditioned, well-maintained vehicles suited for long Rajasthan roads." },
  { icon: Sliders, title: "Personalised Itineraries", desc: "Flexible stops, relaxed pacing and routes shaped around your family or group." },
  { icon: Languages, title: "Hindi & English Communication", desc: "Clear, friendly communication for both domestic and international guests." },
  { icon: HeartHandshake, title: "Genuine Rajasthani Hospitality", desc: "Warmth, respect and personal attention from your first enquiry to final drop-off." },
];

export default function HomePage() {
  const featuredDestinations = destinationsData.slice(0, 8);
  const featuredTours = tourPackagesData.slice(0, 4);
  const featuredFleet = fleetVehicles.slice(0, 6);
  const authenticGallery = galleryItems.filter((g) => g.authentic).slice(0, 6);

  return (
    <>
      {/* 1. Full-Screen Hero with Integrated Booking System */}
      <HeroSection />

      {/* 2. Expanded About Our Story Section (Authentic Storytelling) */}
      <section className="py-16 sm:py-24 bg-ivory bg-heritage-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Authentic Photo Collage — Contextually Matched */}
            <MotionReveal className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                {/* Large Feature: Heritage & Traditional Rajasthani Hospitality */}
                <div className="col-span-7 relative h-64 sm:h-72 rounded-xl overflow-hidden shadow-royal-lg border border-gold/35 group">
                  <Image
                    src="/images/authentic/gb-04.jpg"
                    alt="Jodhpur Chouhan Cabs founder with traditional Rajasthani turban hosts at a heritage palace"
                    fill
                    sizes="(max-width: 1024px) 58vw, 30vw"
                    style={{ objectPosition: "center 20%" }}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent p-3">
                    <p className="text-[11px] font-nav text-gold-light font-medium">
                      Rajasthani Heritage &amp; Local Roots
                    </p>
                  </div>
                </div>

                {/* Supporting: International Guests In-Car Comfort */}
                <div className="col-span-5 relative h-64 sm:h-72 rounded-xl overflow-hidden shadow-royal border border-gold/30 group">
                  <Image
                    src="/images/authentic/gb-01.jpg"
                    alt="Smiling international traveller riding comfortably with Jodhpur Chouhan Cabs chauffeur"
                    fill
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    style={{ objectPosition: "center 20%" }}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent p-3">
                    <p className="text-[11px] font-nav text-gold-light font-medium">
                      Guest Hospitality
                    </p>
                  </div>
                </div>

                {/* Supporting: Fleet Strength */}
                <div className="col-span-5 relative h-48 sm:h-52 rounded-xl overflow-hidden shadow-royal border border-gold/30 group">
                  <Image
                    src="/images/gallery/gallery-08.webp"
                    alt="Jodhpur Chouhan Cabs fleet lineup of white chauffeur-driven vehicles"
                    fill
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    style={{ objectPosition: "center 55%" }}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent p-3">
                    <p className="text-[11px] font-nav text-gold-light font-medium">
                      Chauffeur-Driven Fleet
                    </p>
                  </div>
                </div>

                {/* Large Supporting: International Family & Tour Vehicles */}
                <div className="col-span-7 relative h-48 sm:h-52 rounded-xl overflow-hidden shadow-royal-lg border border-gold/35 group">
                  <Image
                    src="/images/authentic/gb-03.jpg"
                    alt="International family welcomed by Jodhpur Chouhan Cabs beside tour vehicles"
                    fill
                    sizes="(max-width: 1024px) 58vw, 30vw"
                    style={{ objectPosition: "center 22%" }}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent p-3">
                    <p className="text-[11px] font-nav text-gold-light font-medium">
                      Travellers From Around the World
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>

            {/* Rich Storytelling Narrative */}
            <MotionReveal delay={0.1} className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="text-xs font-nav font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  About Our Story
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                Three Decades of Experience, Thousands of Journeys and a Tradition of Hospitality.
              </h2>
              <p className="text-charcoal-muted leading-relaxed text-sm sm:text-base">
                Rooted in the historic Blue City of Jodhpur,{" "}
                <strong className="text-navy">Jodhpur Chouhan Cabs</strong> brings
                approximately 30 years of hands-on experience in welcoming
                travellers and guiding them safely across Rajasthan and nearby
                states.
              </p>
              <p className="text-charcoal-muted leading-relaxed text-sm sm:text-base">
                Over the years, we have had the privilege of driving Indian
                families, corporate travellers, group tours and international
                visitors from different countries — pairing intimate knowledge of
                Rajasthan’s forts, lakes, desert highways and living culture with
                dependable, unhurried chauffeur-driven service.
              </p>
              <p className="text-charcoal-muted leading-relaxed text-sm sm:text-base">
                Every vehicle in our diverse fleet is maintained for comfort,
                cleanliness and long-distance reliability, and every itinerary is
                shaped personally around your pace and interests — guided by
                genuine Rajasthani warmth from your very first call to your final
                farewell.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-lg bg-white border border-sand">
                  <p className="font-serif text-xl font-semibold text-navy">~30 Years</p>
                  <p className="text-xs font-nav text-charcoal-muted">Jodhpur-Based Experience</p>
                </div>
                <div className="p-3.5 rounded-lg bg-white border border-sand">
                  <p className="font-serif text-xl font-semibold text-navy">Hindi &amp; English</p>
                  <p className="text-xs font-nav text-charcoal-muted">Chauffeur Communication</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-white font-nav text-sm font-semibold transition-colors"
                >
                  Read Our Full Story
                  <ArrowRight className="w-4 h-4 text-gold" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-navy/25 hover:border-gold text-navy font-nav text-sm font-semibold transition-colors"
                >
                  View Authentic Photos
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 3. Services Showcase */}
      <section className="py-16 sm:py-24 bg-white border-y border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="Chauffeur-Driven Travel Across Rajasthan"
            subtitle="From prompt airport pickups in Jodhpur to multi-day desert and heritage circuits across Rajasthan and nearby states."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.04}>
                <div className="group h-full bg-ivory rounded-xl overflow-hidden border border-sand/80 hover:border-gold/60 shadow-sm hover:shadow-royal transition-all duration-300 flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectPosition: service.imagePosition || "center" }}
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 w-10 h-10 rounded-full bg-navy/90 border border-gold/60 flex items-center justify-center text-gold shadow-md">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed mt-2 flex-1">
                      {service.shortDescription}
                    </p>
                    <div className="mt-4 pt-3 border-t border-sand/70 flex items-center justify-between">
                      <Link
                        href={`/book?type=${encodeURIComponent(service.journeyType)}`}
                        className="text-xs font-nav font-bold uppercase tracking-wider text-navy hover:text-gold-dark inline-flex items-center gap-1.5 transition-colors"
                      >
                        Enquire Now <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
                      </Link>
                      <span className="text-[11px] font-nav text-charcoal-muted">
                        Chauffeur-Driven
                      </span>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-semibold transition-colors"
            >
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Fleet Showcase */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Fleet"
            title="Comfortable Vehicles for Every Journey"
            subtitle="All vehicles are chauffeur-driven with Hindi and English speaking drivers. Request a quote tailored to your route and group size."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredFleet.map((vehicle, idx) => (
              <MotionReveal key={vehicle.id} delay={idx * 0.05}>
                <div className="group h-full bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/60 shadow-sm hover:shadow-royal transition-all duration-300 flex flex-col">
                  <div className={`relative h-52 overflow-hidden bg-white ${vehicle.imageFit === "contain" ? "p-3" : ""}`}>
                    <Image
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectPosition: vehicle.imagePosition || "center" }}
                      className={`group-hover:scale-105 transition-transform duration-500 ${
                        vehicle.imageFit === "contain" ? "object-contain p-2" : "object-cover"
                      }`}
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy/90 text-gold text-[11px] font-nav font-semibold uppercase tracking-wider border border-gold/40">
                      {vehicle.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs font-nav font-medium text-gold-dark mt-0.5">
                      {vehicle.models}
                    </p>
                    <p className="text-sm text-charcoal-muted mt-3 leading-relaxed flex-1">
                      {vehicle.description}
                    </p>
                    {/* JCR-inspired clean spec grid, without fabricated specs */}
                    <div className="grid grid-cols-2 gap-2 mt-4 py-3 border-y border-sand/70 text-xs font-nav text-navy">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{vehicle.capacity}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Wind className="w-3.5 h-3.5 text-gold-dark" />
                        <span>AC · Chauffeur</span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <Link
                        href={`/book?vehicle=${encodeURIComponent(
                          vehicle.category === "Premium SUV"
                            ? "Innova Crysta"
                            : vehicle.category === "Coaches & Buses"
                            ? "Coaches and buses"
                            : vehicle.category === "Luxury Cars" ||
                              vehicle.category === "Heritage Vehicles"
                            ? "Luxury vehicles"
                            : vehicle.category
                        )}`}
                        className="flex-1 text-center py-2.5 px-3 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-nav font-semibold transition-colors"
                      >
                        Request a Quote
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Jodhpur Chouhan Cabs, I would like to enquire about booking a ${vehicle.name} (${vehicle.models}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                        aria-label={`WhatsApp enquiry for ${vehicle.name}`}
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-navy text-navy hover:bg-navy hover:text-gold font-nav text-sm font-semibold transition-colors"
            >
              View Complete Fleet (Incl. Coaches &amp; Heritage)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Rajasthan Destinations Showcase */}
      <section className="py-16 sm:py-24 bg-white border-y border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Entire Rajasthan Covered"
            title="Discover Iconic Rajasthan Destinations"
            subtitle="Jodhpur is our home base — our chauffeur-driven cabs take you comfortably across all major forts, desert towns, lake cities and wildlife reserves of Rajasthan."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDestinations.map((dest, idx) => (
              <MotionReveal key={dest.slug} delay={idx * 0.04}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group relative block h-80 rounded-xl overflow-hidden shadow-sm hover:shadow-royal-lg transition-all duration-300"
                >
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: dest.imagePosition || "center" }}
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-navy/70 backdrop-blur-sm text-[10px] font-nav font-semibold uppercase tracking-wider text-gold border border-gold/30">
                      {dest.region}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <h3 className="font-serif text-2xl font-semibold group-hover:text-gold-light transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-sand-light/90 mt-1 line-clamp-1">
                      {dest.tagline}
                    </p>
                    <p className="text-[11px] font-nav text-gold mt-2 inline-flex items-center gap-1">
                      Explore cab services <ArrowRight className="w-3 h-3" />
                    </p>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-semibold transition-colors"
            >
              View All 16 Rajasthan Destinations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Tour Packages */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Tour Packages"
            title="Popular Rajasthan Cab Circuits"
            subtitle="Suggested itineraries built from decades of road experience. Every tour can be customised — request a personalised quote with no hidden obligations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTours.map((tour, idx) => (
              <MotionReveal key={tour.slug} delay={idx * 0.05}>
                <Link
                  href={`/tours/${tour.slug}`}
                  className="group h-full bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/60 shadow-sm hover:shadow-royal transition-all flex flex-col"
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
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-navy/85 text-gold text-[11px] font-nav font-semibold">
                      {tour.suggestedDuration}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-1">{tour.route}</p>
                    <p className="text-sm text-charcoal-muted mt-3 line-clamp-2 flex-1">
                      {tour.overview}
                    </p>
                    <span className="mt-4 pt-3 border-t border-sand/70 text-xs font-nav font-bold uppercase tracking-wider text-gold-dark inline-flex items-center gap-1.5">
                      Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-navy text-navy hover:bg-navy hover:text-gold font-nav text-sm font-semibold transition-colors"
            >
              Browse All 8 Tour Packages &amp; Custom Builder
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section className="py-16 sm:py-24 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-heritage-dots opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            theme="dark"
            eyebrow="Why Choose Us"
            title="Dependable Service Rooted in Rajasthani Hospitality"
            subtitle="Experience the peace of mind that comes from travelling with a dedicated, long-established local team."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyChooseUsItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={idx * 0.03}>
                  <div className="h-full p-5 rounded-xl bg-white/5 border border-white/10 hover:border-gold/50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-sand-light/80 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Authentic Customer Gallery Preview */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Authentic Moments"
            title="Real Journeys. Real Guests. Real Fleet."
            subtitle="A glimpse into our chauffeur-driven fleet, cultural village tours and the travellers we have welcomed from India and around the world."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {authenticGallery.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-royal-lg border border-sand/70"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-xs sm:text-sm font-medium">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-semibold transition-colors"
            >
              Open Full Customer Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews Section (Honest / No Fabricated Reviews) */}
      <section className="py-16 sm:py-20 bg-white border-y border-sand/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center gap-1 text-gold mb-4">
            <Star className="w-5 h-5 fill-gold" />
            <Star className="w-5 h-5 fill-gold" />
            <Star className="w-5 h-5 fill-gold" />
            <Star className="w-5 h-5 fill-gold" />
            <Star className="w-5 h-5 fill-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
            Genuine Reviews from Real Travellers
          </h2>
          <p className="text-charcoal-muted text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            We value authenticity above all — we never publish fabricated testimonials or
            invented ratings. Verified Google Business Profile reviews will appear here once
            connected, and recent guests are warmly invited to share their journey experience.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light text-white font-nav text-sm font-semibold transition-colors"
            >
              Visit Reviews Page <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Jodhpur Chouhan Cabs, I travelled with your team and would love to share my feedback."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gold text-navy hover:bg-gold/10 font-nav text-sm font-semibold transition-colors"
            >
              Share Feedback on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-navy via-navy-light to-navy-dark text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-xs font-nav uppercase tracking-[0.24em] text-gold font-semibold">
            {siteConfig.tagline}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-balance">
            Ready to Plan Your Journey Across Rajasthan?
          </h2>
          <p className="text-sand-light/85 max-w-2xl mx-auto text-sm sm:text-base">
            Speak directly with our Jodhpur team for transparent quotes, route advice and
            dependable chauffeur-driven cabs across Rajasthan and nearby states.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold uppercase tracking-wider shadow-gold transition-all"
            >
              Book Your Cab
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Jodhpur Chouhan Cabs, I would like to plan a Rajasthan trip and request a cab quote."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {siteConfig.phone}
            </a>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-sand/40 hover:border-gold text-white font-nav text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-gold" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
