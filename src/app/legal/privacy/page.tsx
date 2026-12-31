import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Jodhpur Chouhan Cabs.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How Jodhpur Chouhan Cabs handles your enquiry details and communication."
        image="/images/destinations/jodhpur.jpg"
        imageAlt="Jodhpur Rajasthan"
        breadcrumb="Privacy Policy"
      />
      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-sand p-7 sm:p-10 space-y-6 text-sm sm:text-base text-charcoal-muted leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                1. Information You Share
              </h2>
              <p>
                When you use our booking enquiry or contact forms, you may enter details
                such as your name, phone number, email address, travel dates, pickup/drop
                locations and passenger count. Our website formats these details so you can
                send them directly to us via WhatsApp or your email app.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                2. How We Use Your Details
              </h2>
              <p>
                We use the information you share solely to respond to your cab enquiry,
                provide a personalised quote, coordinate pickups and support your travel
                arrangements across Rajasthan and nearby states. We do not sell your
                personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                3. Third-Party Services
              </h2>
              <p>
                Clicking WhatsApp, Phone, Email or Map links may open external services
                (such as WhatsApp or Google Maps) governed by their respective privacy
                policies.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                4. Contact Us
              </h2>
              <p>
                For any questions about this Privacy Policy, please contact{" "}
                <strong>{siteConfig.name}</strong> at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-navy font-semibold hover:text-gold-dark"
                >
                  {siteConfig.email}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="text-navy font-semibold hover:text-gold-dark"
                >
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
