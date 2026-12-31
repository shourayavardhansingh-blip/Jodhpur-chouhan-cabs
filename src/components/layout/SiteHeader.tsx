"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  CalendarCheck,
  MapPin,
  Mail,
  Languages,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solid = !isHome || isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-navy/95 backdrop-blur-md shadow-royal border-b border-gold/25"
          : "bg-navy-dark/70 backdrop-blur-[2px] border-b border-white/10"
      }`}
    >
      {/* Clean Top Information Bar (Separated cleanly, ZERO overlap) */}
      <div
        className={`w-full bg-navy-dark/95 border-b border-gold/20 transition-all duration-300 overflow-hidden ${
          isScrolled ? "h-0 opacity-0 border-b-0" : "h-9 sm:h-10 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4 text-[11px] sm:text-xs font-nav text-sand-light">
          {/* Left: Location & Languages */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <span
              className="inline-flex items-center gap-1.5 whitespace-nowrap truncate"
              title="Headquarters: Jodhpur, Rajasthan — Operating across entire Rajasthan & nearby states"
            >
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="hidden md:inline">Jodhpur, Rajasthan · Entire Rajasthan &amp; Nearby States</span>
              <span className="md:hidden">Jodhpur, Rajasthan</span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap text-sand/85 shrink-0">
              <Languages className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>Hindi &amp; English Chauffeurs</span>
            </span>
          </div>

          {/* Right: Phone, WhatsApp, Email Icons */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={`tel:${siteConfig.phoneTel}`}
              title={`Call ${siteConfig.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 text-sand-light hover:text-gold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hello Jodhpur Chouhan Cabs, I would like to enquire about a cab."
              )}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat on WhatsApp"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              title={`Email ${siteConfig.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-sand-light hover:text-gold transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="hidden lg:inline">{siteConfig.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Custom Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-gold/80 shadow-gold shrink-0 bg-navy-dark group-hover:scale-105 transition-transform">
            <Image
              src="/logo-jc.jpg"
              alt="Jodhpur Chouhan Cabs Logo"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base sm:text-xl font-semibold tracking-wide text-white whitespace-nowrap">
              Jodhpur <span className="text-gold">Chouhan</span> Cabs
            </span>
            <span className="text-[9px] sm:text-[10px] font-nav uppercase tracking-[0.18em] text-sand/85 mt-1 whitespace-nowrap">
              Est. ~30 Years · Rajasthan
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links (Visible from lg / 1024px upward) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 xl:px-2.5 py-2 text-[13px] xl:text-[14.5px] font-nav font-bold rounded-md transition-colors whitespace-nowrap ${
                  active
                    ? "text-gold bg-white/10"
                    : "text-white hover:text-gold hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="inline-flex items-center gap-1.5 p-2 rounded-md border border-sand/35 text-white hover:border-gold hover:text-gold text-xs font-nav font-semibold transition-colors whitespace-nowrap"
            title={`Call ${siteConfig.phoneDisplay}`}
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-gold" />
          </a>
          <a
            href={buildWhatsAppUrl(
              "Hello Jodhpur Chouhan Cabs, I would like to enquire about booking a cab in Rajasthan."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 p-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-nav font-semibold transition-colors whitespace-nowrap"
            title="WhatsApp Enquiry"
            aria-label="WhatsApp Enquiry"
          >
            <MessageCircle className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/book"
            className="inline-flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-md bg-gold hover:bg-gold-light text-navy-dark text-[11px] xl:text-xs font-nav font-bold uppercase tracking-wider shadow-gold transition-all whitespace-nowrap"
            title="Book a Cab"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Book a Cab</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="lg:hidden p-2 rounded-md border border-gold/50 text-gold hover:bg-gold/10"
            aria-label="Call Jodhpur Chouhan Cabs"
            title={`Call ${siteConfig.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-md text-white hover:text-gold border border-white/20"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-gold/25 shadow-royal-lg">
          <div className="max-w-7xl mx-auto px-4 py-5 space-y-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-md font-nav text-sm font-medium transition-colors ${
                    active
                      ? "bg-gold/15 text-gold border-l-2 border-gold"
                      : "text-white/90 hover:bg-white/5 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-gold/50 text-gold text-sm font-nav font-semibold"
              >
                <Phone className="w-4 h-4" /> Call {siteConfig.phone}
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Jodhpur Chouhan Cabs, I would like to book a cab in Rajasthan."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md bg-emerald-600 text-white text-sm font-nav font-semibold"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md bg-gold text-navy-dark text-sm font-nav font-bold"
              >
                <CalendarCheck className="w-4 h-4" /> Book Your Cab
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
