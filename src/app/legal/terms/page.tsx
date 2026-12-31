import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for cab enquiries and bookings with Jodhpur Chouhan Cabs.",
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="General terms governing booking enquiries and chauffeur-driven services with Jodhpur Chouhan Cabs."
        image="/images/destinations/jodhpur.jpg"
        imageAlt="Jodhpur Rajasthan"
        breadcrumb="Terms & Conditions"
      />
      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-sand p-7 sm:p-10 space-y-6 text-sm sm:text-base text-charcoal-muted leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                1. Booking Enquiries &amp; Confirmation
              </h2>
              <p>
                Submitting a booking enquiry through this website does not constitute a
                confirmed reservation. All bookings, vehicle categories and fare quotes
                are confirmed directly with our team via phone, WhatsApp or email based on
                availability and travel requirements.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                2. Quotes &amp; Inclusions
              </h2>
              <p>
                Quotes are provided on request based on route, duration, number of
                passengers and selected vehicle category. Any applicable tolls, parking,
                state permit fees or driver allowances will be clarified at the time of
                quoting before your journey is confirmed.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                3. Changes &amp; Cancellations
              </h2>
              <p>
                Please inform us as early as possible for any changes to pickup times,
                routes or cancellations so we can reschedule your chauffeur smoothly.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                4. Service Area &amp; Conduct
              </h2>
              <p>
                All vehicles are chauffeur-driven and operate throughout Rajasthan and
                nearby states. We request all guests to follow applicable road safety
                guidelines and local regulations during travel.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                5. Contact
              </h2>
              <p>
                Questions regarding these terms may be sent to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-navy font-semibold hover:text-gold-dark"
                >
                  {siteConfig.email}
                </a>{" "}
                or {siteConfig.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
