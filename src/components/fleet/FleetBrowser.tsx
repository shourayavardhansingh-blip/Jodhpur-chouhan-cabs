"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Wind, Luggage, Check, MessageCircle } from "lucide-react";
import { FLEET_CATEGORIES, fleetVehicles } from "@/data/fleetData";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function FleetBrowser() {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? fleetVehicles
      : fleetVehicles.filter((v) => v.category === selected);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {FLEET_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-nav font-semibold transition-all ${
              selected === cat
                ? "bg-navy text-gold shadow-royal"
                : "bg-white text-charcoal border border-sand hover:border-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((vehicle) => (
          <article
            key={vehicle.id}
            className="bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/70 shadow-sm hover:shadow-royal-lg transition-all duration-300 flex flex-col"
          >
            <div className={`relative h-56 overflow-hidden bg-white ${vehicle.imageFit === "contain" ? "p-4" : ""}`}>
              <Image
                src={vehicle.image}
                alt={vehicle.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectPosition: vehicle.imagePosition || "center" }}
                className={`transition-transform duration-500 hover:scale-105 ${
                  vehicle.imageFit === "contain" ? "object-contain p-3" : "object-cover"
                }`}
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy/90 text-gold text-[11px] font-nav font-semibold uppercase tracking-wider border border-gold/40">
                {vehicle.category}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-serif text-2xl font-semibold text-navy">
                {vehicle.name}
              </h3>
              <p className="text-xs font-nav font-medium text-gold-dark mt-0.5">
                {vehicle.models}
              </p>
              <p className="text-sm text-charcoal-muted leading-relaxed mt-3">
                {vehicle.description}
              </p>

              <div className="grid grid-cols-1 gap-2 mt-4 py-3.5 border-y border-sand/70 text-xs font-nav text-navy">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{vehicle.capacity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Luggage className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{vehicle.luggage}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>Air-conditioned · Chauffeur-driven</span>
                </div>
              </div>

              <ul className="space-y-1.5 mt-4 mb-5 flex-1">
                {vehicle.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-charcoal">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] font-nav text-charcoal-muted bg-ivory px-3 py-2 rounded-md mb-4">
                <strong className="text-navy">Ideal for:</strong> {vehicle.idealFor}
              </p>

              <div className="flex gap-2">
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
                  className="flex-1 text-center py-2.5 px-4 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-nav font-semibold transition-colors"
                >
                  Request a Quote
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Jodhpur Chouhan Cabs, I would like to enquire about hiring a ${vehicle.name} (${vehicle.models}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-nav font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
