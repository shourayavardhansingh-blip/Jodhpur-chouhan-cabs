"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, Clock } from "lucide-react";
import { destinationsData } from "@/data/destinationsData";

const regions = [
  "All Regions",
  "Marwar & Desert",
  "Mewar & Lakes",
  "Dhundhar & Heritage",
  "Hadoti & Wildlife",
] as const;

export function DestinationsBrowser() {
  const [region, setRegion] = useState<string>("All Regions");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    return destinationsData.filter((d) => {
      const matchesRegion = region === "All Regions" || d.region === region;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.attractions.some((a) => a.name.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [region, query]);

  return (
    <div>
      {/* Search + Region Filters */}
      <div className="bg-white rounded-xl border border-sand p-4 sm:p-5 shadow-sm mb-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination or attraction (e.g. Mehrangarh, Amber, Pushkar)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`px-3.5 py-2 rounded-full text-xs font-nav font-semibold transition-all ${
                region === r
                  ? "bg-navy text-gold"
                  : "bg-ivory text-charcoal border border-sand hover:border-gold"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-sand">
          <p className="font-serif text-2xl text-navy">No destinations found</p>
          <p className="text-sm text-charcoal-muted mt-2">
            Try clearing your search or selecting &ldquo;All Regions&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegion("All Regions");
            }}
            className="mt-4 px-5 py-2 rounded-lg bg-navy text-gold text-xs font-nav font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="group bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/70 shadow-sm hover:shadow-royal-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  style={{ objectPosition: dest.imagePosition || "center" }}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/80 text-gold text-[10px] font-nav font-semibold uppercase tracking-wider border border-gold/30">
                  {dest.region}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[11px] font-nav text-sand-light">
                  <Clock className="w-3 h-3 text-gold" /> {dest.suggestedDuration}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-2xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                  {dest.name}
                </h3>
                <p className="text-xs font-nav text-gold-dark mt-0.5">
                  {dest.tagline}
                </p>
                <p className="text-sm text-charcoal-muted mt-2.5 line-clamp-2 flex-1">
                  {dest.introduction}
                </p>
                <span className="mt-4 pt-3 border-t border-sand/70 text-xs font-nav font-bold uppercase tracking-wider text-navy inline-flex items-center gap-1.5 group-hover:text-gold-dark transition-colors">
                  Explore &amp; Book Cab <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
