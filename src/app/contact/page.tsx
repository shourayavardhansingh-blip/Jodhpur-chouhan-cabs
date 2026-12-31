import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Globe, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Jodhpur Chouhan Cabs on 9414559010 or Jodhpurchouhancabs@gmail.com for cab bookings, airport transfers and Rajasthan tour enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Jodhpur Chouhan Cabs"
        subtitle="Headquartered in Jodhpur, Rajasthan — available for cab enquiries throughout Rajasthan and nearby states."
        image="/images/destinations/jodhpur.jpg"
        imageAlt="Jodhpur Blue City skyline and Mehrangarh Fort"
        breadcrumb="Contact Us"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy text-white rounded-2xl border border-gold/40 p-7 space-y-6">
              <div>
                <p className="text-xs font-nav uppercase tracking-[0.22em] text-gold font-semibold">
                  Business Information
                </p>
                <h2 className="font-serif text-3xl font-semibold mt-1">
                  {siteConfig.name}
                </h2>
                <p className="text-sm text-sand-light/85 mt-1">
                  {siteConfig.tagline}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Location &amp; Base</p>
                    <p className="text-sand-light/85">{siteConfig.headquarters}</p>
                    <p className="text-xs text-sand/75 mt-0.5">
                      Operating Region: {siteConfig.operatingRegion}
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white group-hover:text-gold transition-colors">
                      Phone Number
                    </p>
                    <p className="text-sand-light/90">{siteConfig.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    "Hello Jodhpur Chouhan Cabs, I would like to enquire about a cab."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      WhatsApp
                    </p>
                    <p className="text-sand-light/90">{siteConfig.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white group-hover:text-gold transition-colors">
                      Business Email
                    </p>
                    <p className="text-sand-light/90 break-all">{siteConfig.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Website</p>
                    <p className="text-sand-light/75">
                      [https://www.chouhanjodhpurcabs.in/]
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Jodhpur Chouhan Cabs, I would like to book a cab in Rajasthan."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>

              <Link
                href="/book"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-nav text-sand hover:text-gold transition-colors border-t border-white/15 pt-4"
              >
                Looking for the full cab booking form? Go to Book a Cab
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 space-y-6">
            <ContactForm />
          </div>
        </div>

        {/* Google Maps Embed for Jodhpur */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
          <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-sand flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Our Base Location — Jodhpur, Rajasthan
                </h3>
                <p className="text-xs text-charcoal-muted">
                  Serving Jodhpur, Jaipur, Jaisalmer, Udaipur and all of Rajasthan &amp; nearby states
                </p>
              </div>
            </div>
            <div className="w-full h-80 sm:h-96 bg-ivory">
              <iframe
                title="Jodhpur, Rajasthan Map - Jodhpur Chouhan Cabs"
                src="https://www.google.com/maps?q=Jodhpur,+Rajasthan,+India&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
