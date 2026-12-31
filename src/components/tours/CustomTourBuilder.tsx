"use client";

import { useState } from "react";
import { MessageCircle, Mail, Check } from "lucide-react";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/data/siteConfig";

const selectableDestinations = [
  "Jodhpur",
  "Jaisalmer",
  "Jaipur",
  "Udaipur",
  "Bikaner",
  "Pushkar",
  "Mount Abu",
  "Ajmer",
  "Chittorgarh",
  "Kumbhalgarh",
  "Ranakpur",
  "Bundi",
  "Kota",
  "Barmer",
  "Osian",
  "Ranthambore",
];

const durations = [
  "1 Day",
  "2–3 Days",
  "4–5 Days",
  "6–8 Days",
  "9–12 Days",
  "14+ Days",
];

const vehicles = [
  "Sedan",
  "SUV",
  "Innova Crysta",
  "Tempo Traveller",
  "Luxury vehicles",
  "Coaches and buses",
];

export function CustomTourBuilder() {
  const [selectedDests, setSelectedDests] = useState<string[]>(["Jodhpur", "Jaisalmer"]);
  const [duration, setDuration] = useState("4–5 Days");
  const [vehicle, setVehicle] = useState("Innova Crysta");
  const [passengers, setPassengers] = useState("4");

  const toggleDest = (name: string) => {
    setSelectedDests((prev) =>
      prev.includes(name) ? prev.filter((d) => d !== name) : [...prev, name]
    );
  };

  const summary = `Custom Rajasthan Tour Quote Request:\n• Destinations: ${
    selectedDests.length ? selectedDests.join(", ") : "Flexible / Suggest route"
  }\n• Suggested Duration: ${duration}\n• Preferred Vehicle: ${vehicle}\n• Passengers: ${passengers}`;

  return (
    <div className="bg-navy text-white rounded-2xl border border-gold/40 shadow-royal-lg p-6 sm:p-10">
      <div className="max-w-2xl mb-6">
        <p className="text-xs font-nav font-semibold uppercase tracking-[0.22em] text-gold">
          Customise Your Itinerary
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
          Build Your Own Rajasthan Tour
        </h3>
        <p className="text-sm text-sand-light/85 mt-2">
          Select the destinations, duration and vehicle category you prefer, then request a
          personalised quote directly from our Jodhpur team.
        </p>
      </div>

      {/* Destinations Picker */}
      <div className="mb-6">
        <p className="text-xs font-nav uppercase tracking-wider text-sand mb-3 font-semibold">
          1. Choose Destinations ({selectedDests.length} selected)
        </p>
        <div className="flex flex-wrap gap-2">
          {selectableDestinations.map((dest) => {
            const active = selectedDests.includes(dest);
            return (
              <button
                key={dest}
                type="button"
                onClick={() => toggleDest(dest)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-nav font-medium transition-all ${
                  active
                    ? "bg-gold text-navy-dark font-bold"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
              >
                {active && <Check className="w-3.5 h-3.5" />}
                {dest}
              </button>
            );
          })}
        </div>
      </div>

      {/* Duration, Vehicle, Passengers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <label className="block">
          <span className="text-xs font-nav uppercase tracking-wider text-sand mb-1.5 block font-semibold">
            2. Duration
          </span>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-navy-dark border border-gold/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {durations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-nav uppercase tracking-wider text-sand mb-1.5 block font-semibold">
            3. Vehicle Category
          </span>
          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-navy-dark border border-gold/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {vehicles.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-nav uppercase tracking-wider text-sand mb-1.5 block font-semibold">
            4. Passengers
          </span>
          <input
            type="number"
            min="1"
            max="60"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-navy-dark border border-gold/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={buildWhatsAppUrl(`Hello Jodhpur Chouhan Cabs,\n\n${summary}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Request Quote on WhatsApp
        </a>
        <a
          href={buildMailtoUrl("Custom Rajasthan Tour Quote Request", summary)}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-light text-navy-dark font-nav text-sm font-bold transition-colors"
        >
          <Mail className="w-4 h-4" />
          Request Quote via Email
        </a>
      </div>
    </div>
  );
}
