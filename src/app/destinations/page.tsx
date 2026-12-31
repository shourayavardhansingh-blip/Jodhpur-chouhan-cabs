import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { DestinationsBrowser } from "@/components/destinations/DestinationsBrowser";

export const metadata: Metadata = {
  title: "Rajasthan Destinations",
  description:
    "Explore chauffeur-driven cab services across 16 Rajasthan destinations including Jodhpur, Jaisalmer, Jaipur, Udaipur, Bikaner, Pushkar, Mount Abu, Ajmer, Chittorgarh, Kumbhalgarh, Ranakpur, Bundi, Kota, Barmer, Osian and Ranthambore.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Entire Rajasthan Covered"
        title="Rajasthan Destinations"
        subtitle="Jodhpur is our headquarters — not our boundary. Explore chauffeur-driven cab services across forts, deserts, lakes and heritage towns throughout Rajasthan."
        image="/images/destinations/udaipur.jpg"
        imageAlt="City Palace and Lake Pichola in Udaipur, Rajasthan"
        breadcrumb="Rajasthan Destinations"
      />
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <DestinationsBrowser />
        </div>
      </section>
    </>
  );
}
