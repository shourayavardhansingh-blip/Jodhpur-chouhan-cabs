"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Car,
  Compass,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { BookingForm } from "@/components/booking/BookingForm";

const heroSlides = [
  {
    src: "/images/destinations/jodhpur.jpg",
    alt: "Mehrangarh Fort towering over the Blue City of Jodhpur, Rajasthan",
    label: "Mehrangarh Fort · Jodhpur",
    position: "center 38%",
  },
  {
    src: "/images/destinations/jaisalmer-fort.jpg",
    alt: "Golden sandstone walls of Jaisalmer Fort (Sonar Quila) at sunrise",
    label: "Sonar Quila · Jaisalmer",
    position: "center 55%",
  },
  {
    src: "/images/destinations/udaipur-lake-palace-closeup.jpg",
    alt: "Taj Lake Palace floating on Lake Pichola in Udaipur, Rajasthan",
    label: "Taj Lake Palace · Udaipur",
    position: "center 40%",
  },
  {
    src: "/images/gallery/gallery-07.webp",
    alt: "Jodhpur Chouhan Cabs fleet of white Toyota Innova Crysta cars at the Thar Desert dunes",
    label: "Our Fleet · Thar Desert Dunes",
    position: "center 55%",
  },
  {
    src: "/images/destinations/jaipur.jpg",
    alt: "Amber Fort overlooking the hills of Jaipur, Rajasthan",
    label: "Amber Fort · Jaipur",
    position: "center 45%",
  },
];

const trustIndicators = [
  { icon: Award, label: "30 Years of Experience" },
  { icon: ShieldCheck, label: "Professional Chauffeurs" },
  { icon: Car, label: "Comfortable Fleet" },
  { icon: Compass, label: "Rajasthan Travel Experts" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section className="relative min-h-[100svh] flex items-center bg-navy-dark pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      {/* Bright, Crystal-Clear Crossfading Rajasthan Photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.src}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={currentSlide.src}
            alt={currentSlide.alt}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            style={{ objectPosition: currentSlide.position }}
            className="object-cover brightness-[1.05] contrast-[1.04]"
            quality={88}
          />
        </motion.div>
      </AnimatePresence>

      {/* Balanced Scrim: Keeps Left Text Readable While Letting Rajasthan Imagery Shine */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/80 via-navy-dark/40 to-navy-dark/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/65 via-transparent to-navy-dark/25" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Headline & Trust Block */}
          <div className="lg:col-span-6 xl:col-span-7 text-white space-y-5 sm:space-y-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-dark/55 backdrop-blur-sm border border-gold/60 text-xs font-nav font-semibold uppercase tracking-[0.18em] text-gold-light"
            >
              <MapPin className="w-3.5 h-3.5 text-gold" />
              Jodhpur Base · Entire Rajasthan &amp; Nearby States
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.08] tracking-tight text-white text-balance"
            >
              {siteConfig.heroHeading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl"
            >
              {siteConfig.heroSubheading}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold uppercase tracking-wider shadow-gold transition-all"
              >
                Book Your Journey
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-navy-dark/55 hover:bg-navy-dark/75 backdrop-blur-sm border border-white/50 text-white font-nav text-sm font-semibold transition-all"
              >
                Explore Rajasthan
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/25"
            >
              {trustIndicators.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 text-xs font-nav text-white"
                  >
                    <div className="w-8 h-8 rounded-full bg-navy-dark/65 border border-gold/60 flex items-center justify-center shrink-0 text-gold">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="leading-snug font-medium">{item.label}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Slide Location Caption & Dots */}
            <div className="flex items-center gap-4 pt-1">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-gold"
                        : "w-2 bg-white/55 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-nav font-medium text-white bg-navy-dark/45 px-2.5 py-1 rounded-full backdrop-blur-sm">
                {currentSlide.label}
              </span>
            </div>
          </div>

          {/* Right Frosted-Glass Quick Booking Widget */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <BookingForm
              compact
              glass
              heading="Book Your Rajasthan Cab"
              defaultJourneyType="Rajasthan tour package"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
