"use client";

import { useState, FormEvent } from "react";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Car,
  User,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
} from "lucide-react";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export const JOURNEY_TYPES = [
  "One-way",
  "Round trip",
  "Local sightseeing",
  "Airport transfer",
  "Railway station transfer",
  "Outstation",
  "Rajasthan tour package",
] as const;

export const VEHICLE_CATEGORIES = [
  "Sedan",
  "SUV",
  "Innova Crysta",
  "Tempo Traveller",
  "Luxury vehicles",
  "Coaches and buses",
] as const;

interface BookingFormProps {
  compact?: boolean;
  glass?: boolean;
  defaultJourneyType?: string;
  defaultVehicle?: string;
  defaultPickup?: string;
  defaultDrop?: string;
  defaultNotes?: string;
  heading?: string;
  subtitle?: string;
}

interface FormState {
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  journeyType: string;
  vehicleCategory: string;
  passengers: string;
  name: string;
  phone: string;
  email: string;
  requirements: string;
}

export function BookingForm({
  compact = false,
  glass = false,
  defaultJourneyType = "Rajasthan tour package",
  defaultVehicle = "Innova Crysta",
  defaultPickup = "Jodhpur",
  defaultDrop = "",
  defaultNotes = "",
  heading = "Request a Cab Quote",
  subtitle = "Share your journey details. No instant payment required — our team confirms availability & fare personally.",
}: BookingFormProps) {
  const [form, setForm] = useState<FormState>({
    pickupLocation: defaultPickup,
    dropLocation: defaultDrop,
    pickupDate: "",
    pickupTime: "",
    journeyType: defaultJourneyType,
    vehicleCategory: defaultVehicle,
    passengers: "2",
    name: "",
    phone: "",
    email: "",
    requirements: defaultNotes,
  });

  const [error, setError] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const buildSummaryText = (refId: string) => {
    const lines = [
      `Cab Enquiry Ref: ${refId}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Journey Type: ${form.journeyType}`,
      `Pickup: ${form.pickupLocation}`,
      `Drop / Route: ${form.dropLocation}`,
      `Date: ${form.pickupDate}${form.pickupTime ? ` at ${form.pickupTime}` : ""}`,
      `Vehicle Category: ${form.vehicleCategory}`,
      `Passengers: ${form.passengers}`,
      form.requirements ? `Additional Requirements: ${form.requirements}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const validate = () => {
    if (!form.pickupLocation.trim()) return "Please enter a pickup location.";
    if (!form.dropLocation.trim()) return "Please enter a drop location or tour route.";
    if (!form.pickupDate) return "Please select a pickup date.";
    if (!form.name.trim()) return "Please enter your full name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8)
      return "Please enter a valid phone / WhatsApp number.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Please enter a valid email address.";
    return "";
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    const refId = `JCC-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setError("");
  };

  if (submittedRef) {
    const summary = buildSummaryText(submittedRef);
    return (
      <div className="bg-white rounded-xl border border-gold/40 shadow-royal-lg p-6 sm:p-8 text-charcoal">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
          <div>
            <p className="text-xs font-nav uppercase tracking-[0.2em] text-gold-dark font-semibold">
              Enquiry Ready · Ref {submittedRef}
            </p>
            <h3 className="font-serif text-2xl text-navy mt-1">
              Thank you, {form.name}!
            </h3>
          </div>
        </div>
        <p className="text-sm text-charcoal-muted leading-relaxed mb-5">
          Your enquiry has been prepared. Because availability and routes vary across Rajasthan,
          please send this enquiry directly via <strong>WhatsApp</strong> or <strong>Email</strong>{" "}
          to receive your personalised quote from our Jodhpur team.
        </p>

        <div className="bg-ivory border border-sand rounded-lg p-4 text-xs sm:text-sm font-mono whitespace-pre-line text-navy mb-6">
          {summary}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <a
            href={buildWhatsAppUrl(
              `Hello Jodhpur Chouhan Cabs,\n\n${summary}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </a>
          <a
            href={buildMailtoUrl(
              `Cab Booking Enquiry [${submittedRef}] - ${form.name}`,
              summary
            )}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-navy hover:bg-navy-light text-white font-nav text-sm font-semibold transition-colors"
          >
            <Mail className="w-4 h-4 text-gold" />
            Send via Email
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-muted pt-3 border-t border-sand/60">
          <span>
            Or call us directly:{" "}
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="text-navy font-semibold hover:text-gold-dark"
            >
              {siteConfig.phoneDisplay}
            </a>
          </span>
          <button
            type="button"
            onClick={resetForm}
            className="text-gold-dark hover:underline font-medium"
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl border shadow-royal-lg ${
        glass
          ? "bg-white/[0.84] backdrop-blur-xl border-white/60"
          : "bg-white/95 backdrop-blur-md border-gold/30"
      } ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}
      noValidate
    >
      <div className={compact ? "mb-4" : "mb-6"}>
        <p className="text-[11px] font-nav uppercase tracking-[0.22em] text-gold-dark font-semibold">
          Chauffeur-Driven · Rajasthan &amp; Nearby States
        </p>
        <h3 className={`font-serif text-navy font-semibold mt-1 ${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>
          {heading}
        </h3>
        {!compact && (
          <p className="text-sm text-charcoal-muted mt-1.5">{subtitle}</p>
        )}
      </div>

      {/* Journey Type Quick Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {JOURNEY_TYPES.slice(0, compact ? 4 : 7).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => update("journeyType", type)}
            className={`px-3 py-1.5 rounded-full text-xs font-nav font-medium transition-all ${
              form.journeyType === type
                ? "bg-navy text-gold shadow-sm"
                : "bg-ivory text-charcoal hover:bg-sand/50 border border-sand"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2 gap-3" : "sm:grid-cols-2 lg:grid-cols-3 gap-4"}`}>
        {/* Pickup */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-dark" /> Pickup Location *
          </span>
          <input
            type="text"
            value={form.pickupLocation}
            onChange={(e) => update("pickupLocation", e.target.value)}
            placeholder="e.g. Jodhpur Airport / Hotel"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            required
          />
        </label>

        {/* Drop */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-dark" /> Drop / Destinations *
          </span>
          <input
            type="text"
            value={form.dropLocation}
            onChange={(e) => update("dropLocation", e.target.value)}
            placeholder="e.g. Jaisalmer / Udaipur / Sightseeing"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            required
          />
        </label>

        {/* Journey Type Select (for compact view full list) */}
        {compact && (
          <label className="block sm:col-span-2 lg:col-span-1">
            <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-gold-dark" /> Journey Type
            </span>
            <select
              value={form.journeyType}
              onChange={(e) => update("journeyType", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            >
              {JOURNEY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        )}

        {/* Pickup Date */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gold-dark" /> Pickup Date *
          </span>
          <input
            type="date"
            value={form.pickupDate}
            onChange={(e) => update("pickupDate", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            required
          />
        </label>

        {/* Pickup Time */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-dark" /> Pickup Time
          </span>
          <input
            type="time"
            value={form.pickupTime}
            onChange={(e) => update("pickupTime", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          />
        </label>

        {/* Vehicle Category */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-gold-dark" /> Vehicle Category
          </span>
          <select
            value={form.vehicleCategory}
            onChange={(e) => update("vehicleCategory", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          >
            {VEHICLE_CATEGORIES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        {/* Passengers */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gold-dark" /> Passengers
          </span>
          <input
            type="number"
            min="1"
            max="60"
            value={form.passengers}
            onChange={(e) => update("passengers", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          />
        </label>

        {/* Name */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-gold-dark" /> Full Name *
          </span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            required
          />
        </label>

        {/* Phone */}
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-gold-dark" /> Phone / WhatsApp *
          </span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            required
          />
        </label>

        {/* Email */}
        <label className={`block ${compact ? "sm:col-span-2" : ""}`}>
          <span className="text-xs font-nav font-semibold text-navy mb-1 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-gold-dark" /> Email Address
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="Optional — for written quote"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          />
        </label>

        {/* Additional Requirements */}
        <label className={`block ${compact ? "sm:col-span-2" : "sm:col-span-2 lg:col-span-3"}`}>
          <span className="text-xs font-nav font-semibold text-navy mb-1 block">
            Additional Requirements
          </span>
          <textarea
            rows={compact ? 2 : 3}
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            placeholder="Preferred stops, child seat request, flight/train number, multi-city itinerary..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold resize-none"
          />
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-bold uppercase tracking-wider shadow-royal transition-all"
        >
          <Send className="w-4 h-4" />
          Generate Booking Enquiry
        </button>
        <a
          href={buildWhatsAppUrl(
            `Hello Jodhpur Chouhan Cabs, I'd like a quote for ${form.journeyType} from ${form.pickupLocation || "Jodhpur"} to ${form.dropLocation || "Rajasthan"} (${form.vehicleCategory}, ${form.passengers} passengers).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Quick WhatsApp
        </a>
      </div>

      <p className="mt-3 text-[11px] text-charcoal-muted text-center">
        Request a quote — no online payment or instant booking charge. We respond personally from Jodhpur.
      </p>
    </form>
  );
}
