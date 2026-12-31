import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Compass } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/gallery", label: "Customer Gallery" },
  { href: "/reviews", label: "Customer Reviews" },
  { href: "/contact", label: "Contact Us" },
  { href: "/book", label: "Book a Cab" },
];

const popularDestinations = [
  { href: "/destinations/jodhpur", label: "Jodhpur" },
  { href: "/destinations/jaisalmer", label: "Jaisalmer" },
  { href: "/destinations/jaipur", label: "Jaipur" },
  { href: "/destinations/udaipur", label: "Udaipur" },
  { href: "/destinations/bikaner", label: "Bikaner" },
  { href: "/destinations/pushkar", label: "Pushkar" },
  { href: "/destinations/mount-abu", label: "Mount Abu" },
  { href: "/destinations/ranthambore", label: "Ranthambore" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-ivory/90 border-t-2 border-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-gold/80 bg-navy-dark shrink-0">
                <Image
                  src="/logo-jc.jpg"
                  alt="Jodhpur Chouhan Cabs Logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  Jodhpur <span className="text-gold">Chouhan</span> Cabs
                </p>
                <p className="text-[10px] font-nav uppercase tracking-[0.2em] text-sand">
                  {siteConfig.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm text-sand-light/80 leading-relaxed">
              Headquartered in Jodhpur with approximately 30 years of experience
              delivering dependable, chauffeur-driven transportation and
              personalised tours throughout Rajasthan and nearby states.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-nav text-gold bg-white/5 border border-gold/25 px-3 py-1.5 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              Hindi &amp; English Speaking Chauffeurs
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" /> Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-nav">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sand-light/80 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Rajasthan Destinations */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" /> Rajasthan Destinations
            </h3>
            <ul className="space-y-2.5 text-sm font-nav">
              {popularDestinations.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sand-light/80 hover:text-gold transition-colors"
                  >
                    {item.label} Cab &amp; Tours
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/destinations"
                  className="text-gold hover:text-gold-light font-semibold transition-colors"
                >
                  View All 16 Destinations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" /> Reach Us
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">Headquarters</p>
                  <p className="text-sand-light/80">Jodhpur, Rajasthan, India</p>
                  <p className="text-xs text-sand/70 mt-0.5">
                    Operating across entire Rajasthan &amp; nearby states
                  </p>
                </div>
              </div>
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center gap-3 text-sand-light/90 hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sand-light/90 hover:text-gold transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Jodhpur Chouhan Cabs, I would like a quote for a cab in Rajasthan."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sand/75 font-nav">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="hover:text-gold transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
