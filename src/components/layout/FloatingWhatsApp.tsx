"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/siteConfig";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={`tel:${siteConfig.phoneTel}`}
        aria-label="Call Jodhpur Chouhan Cabs"
        className="md:hidden w-12 h-12 rounded-full bg-navy text-gold border border-gold/50 shadow-royal-lg flex items-center justify-center hover:scale-105 transition-transform"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={buildWhatsAppUrl(
          "Hello Jodhpur Chouhan Cabs, I would like to enquire about a cab booking in Rajasthan."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="group inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-royal-lg font-nav text-sm font-semibold transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
