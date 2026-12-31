import type { Metadata } from "next";
import Link from "next/link";
import { Star, ShieldCheck, MessageCircle, Mail, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { siteConfig, buildMailtoUrl, buildWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Genuine customer feedback and Google Business Profile review information for Jodhpur Chouhan Cabs.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Traveller Feedback"
        title="Customer Reviews"
        subtitle="We believe in complete honesty — we never publish fabricated testimonials or invented ratings."
        image="/images/gallery/gallery-04.webp"
        imageAlt="International travellers smiling with Jodhpur Chouhan Cabs chauffeur"
        breadcrumb="Customer Reviews"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Transparent Google Reviews Notice */}
          <div className="bg-white rounded-2xl border border-gold/40 shadow-royal p-8 sm:p-10 text-center space-y-5">
            <div className="inline-flex items-center justify-center gap-1 text-gold">
              <Star className="w-6 h-6 fill-gold" />
              <Star className="w-6 h-6 fill-gold" />
              <Star className="w-6 h-6 fill-gold" />
              <Star className="w-6 h-6 fill-gold" />
              <Star className="w-6 h-6 fill-gold" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
              Verified Google Business Profile Reviews
            </h2>
            <p className="text-charcoal-muted leading-relaxed max-w-2xl mx-auto">
              Our verified Google Business Profile reviews widget is being connected.
              Rather than displaying placeholder quotes or made-up scores, we prefer to
              show only real feedback written by guests who have actually travelled with
              Jodhpur Chouhan Cabs.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ivory border border-sand text-xs font-nav font-semibold text-navy">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              100% Authentic Review Policy
            </div>
          </div>

          {/* Share Your Experience */}
          <div className="bg-navy text-white rounded-2xl border border-gold/40 p-8 sm:p-10 text-center space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
              Travelled With Us Recently?
            </h3>
            <p className="text-sm text-sand-light/85 max-w-xl mx-auto">
              We would truly appreciate hearing about your journey, your chauffeur and
              your experience across Rajasthan. Share your review or feedback directly
              with our team:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello Jodhpur Chouhan Cabs, I would like to share a review of my recent journey with you."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Share Feedback on WhatsApp
              </a>
              <a
                href={buildMailtoUrl(
                  "Customer Review - Jodhpur Chouhan Cabs",
                  "Hello Jodhpur Chouhan Cabs,\n\nI would like to share my experience travelling with your team:\n\n"
                )}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email a Review
              </a>
            </div>
            <p className="text-xs text-sand/70 pt-2">
              Direct email: {siteConfig.email} · Phone / WhatsApp: {siteConfig.phoneDisplay}
            </p>
          </div>

          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-nav font-semibold text-navy hover:text-gold-dark transition-colors"
            >
              See Authentic Photos of Our Guests &amp; Fleet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
