import type { Metadata } from "next";
import { Phone, MessageCircle, ShieldCheck, Languages, Clock } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { BookingForm } from "@/components/booking/BookingForm";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Book a Cab",
  description:
    "Request a chauffeur-driven cab quote for Jodhpur, Jaipur, Jaisalmer, Udaipur and all across Rajasthan and nearby states.",
};

export default function BookPage({
  searchParams,
}: {
  searchParams: { type?: string; vehicle?: string; pickup?: string; drop?: string };
}) {
  return (
    <>
      <PageBanner
        eyebrow="Fast & Personal Enquiry"
        title="Book Your Cab in Rajasthan"
        subtitle="Fill in your trip details to generate a booking enquiry. Send it via WhatsApp or Email for a personalised quote from our Jodhpur team."
        image="/images/destinations/jaisalmer.jpg"
        imageAlt="Golden desert road and Jaisalmer Fort in Rajasthan"
        breadcrumb="Book a Cab"
      />

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <BookingForm
              defaultJourneyType={searchParams.type || "Rajasthan tour package"}
              defaultVehicle={searchParams.vehicle || "Innova Crysta"}
              defaultPickup={searchParams.pickup || "Jodhpur"}
              defaultDrop={searchParams.drop || ""}
            />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-navy text-white rounded-xl border border-gold/40 p-6 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-gold">
                Prefer to Speak Directly?
              </h3>
              <p className="text-sm text-sand-light/85 leading-relaxed">
                Call or message our Jodhpur desk for immediate route advice and
                availability across Rajasthan and nearby states.
              </p>
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center justify-center gap-2 py-3 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" /> Call {siteConfig.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Jodhpur Chouhan Cabs, I would like to enquire about booking a cab."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
            </div>

            <div className="bg-white rounded-xl border border-sand p-6 space-y-4">
              <h4 className="font-serif text-xl font-semibold text-navy">
                What to Expect
              </h4>
              <ul className="space-y-3 text-sm text-charcoal-muted">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>No online payment or fabricated instant pricing — honest personal quotes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Languages className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>Hindi &amp; English speaking professional chauffeurs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>Flexible itineraries tailored to your schedule.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
