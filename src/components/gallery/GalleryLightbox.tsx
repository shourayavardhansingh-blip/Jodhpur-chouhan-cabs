"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_CATEGORIES, galleryItems } from "@/data/galleryData";

export function GalleryLightbox() {
  const [category, setCategory] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filtered =
    category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % filtered.length));
      } else if (e.key === "ArrowLeft") {
        setZoomed(false);
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setLightboxIdx(null);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-nav font-semibold transition-all ${
              category === cat
                ? "bg-navy text-gold shadow-royal"
                : "bg-white text-charcoal border border-sand hover:border-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style Responsive Columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setLightboxIdx(idx);
              setZoomed(false);
            }}
            className="group break-inside-avoid block w-full text-left bg-white rounded-xl overflow-hidden border border-sand hover:border-gold/70 shadow-sm hover:shadow-royal-lg transition-all duration-300"
          >
            <div className="relative overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                width={800}
                height={600}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {item.authentic && (
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-navy/85 text-gold text-[10px] font-nav font-semibold uppercase tracking-wider border border-gold/40">
                  Authentic Photo
                </span>
              )}
              <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/30 transition-colors flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-nav font-semibold uppercase tracking-wider text-gold-dark">
                {item.category}
              </p>
              <h3 className="font-serif text-lg font-semibold text-navy mt-0.5">
                {item.title}
              </h3>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-navy-dark/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="w-full flex items-center justify-between text-white mb-3">
              <span className="text-xs font-nav text-sand">
                {lightboxIdx + 1} / {filtered.length} · {activeItem.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                >
                  {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    setZoomed(false);
                  }}
                  className="p-2 rounded-full bg-white/10 hover:bg-gold hover:text-navy-dark text-white transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative w-full max-h-[75vh] overflow-auto rounded-xl border border-gold/30 bg-black flex items-center justify-center">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={1400}
                height={1000}
                className={`max-h-[74vh] w-auto object-contain transition-transform duration-300 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
                onClick={() => setZoomed((z) => !z)}
              />
            </div>

            {/* Caption */}
            <div className="text-center mt-4 max-w-2xl">
              <h3 className="font-serif text-xl text-white">{activeItem.title}</h3>
              <p className="text-sm text-sand-light/85 mt-1">{activeItem.caption}</p>
            </div>

            {/* Prev / Next */}
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
                  }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-6 p-2.5 rounded-full bg-navy/90 border border-gold/50 text-gold hover:bg-gold hover:text-navy-dark transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIdx((lightboxIdx + 1) % filtered.length);
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-6 p-2.5 rounded-full bg-navy/90 border border-gold/50 text-gold hover:bg-gold hover:text-navy-dark transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
