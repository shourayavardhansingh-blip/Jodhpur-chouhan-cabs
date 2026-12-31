"use client";

import { useState, FormEvent } from "react";
import { Send, MessageCircle, Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/data/siteConfig";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Cab Booking Enquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone number and message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const formatted = `Name: ${name}\nPhone: ${phone}${
    email ? `\nEmail: ${email}` : ""
  }\nTopic: ${subject}\n\nMessage:\n${message}`;

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-gold/40 shadow-royal p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          <h3 className="font-serif text-2xl text-navy">Message Ready to Send</h3>
        </div>
        <p className="text-sm text-charcoal-muted mb-5">
          Choose how you would like to send your message to Jodhpur Chouhan Cabs:
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(`Hello Jodhpur Chouhan Cabs,\n\n${formatted}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-nav text-sm font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> Send via WhatsApp
          </a>
          <a
            href={buildMailtoUrl(subject, formatted)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy hover:bg-navy-light text-white font-nav text-sm font-semibold"
          >
            <Mail className="w-4 h-4 text-gold" /> Send via Email
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-xs text-gold-dark hover:underline font-nav font-medium"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-sand shadow-royal p-6 sm:p-8 space-y-4"
      noValidate
    >
      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
        Send Us a Message
      </h3>
      <p className="text-sm text-charcoal-muted">
        Have a question about routes, vehicles or multi-day Rajasthan tours? We’re happy to help.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 block">
            Full Name *
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 block">
            Phone / WhatsApp *
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
            required
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 block">
            Email (Optional)
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          />
        </label>
        <label className="block">
          <span className="text-xs font-nav font-semibold text-navy mb-1 block">
            Subject
          </span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option>Cab Booking Enquiry</option>
            <option>Rajasthan Tour Package</option>
            <option>Airport / Station Transfer</option>
            <option>Corporate Transportation</option>
            <option>Group / Tempo Traveller Enquiry</option>
            <option>General Question</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-nav font-semibold text-navy mb-1 block">
          Message *
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your travel dates, route, group size or any questions..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-sand bg-ivory/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
          required
        />
      </label>

      {error && (
        <div role="alert" className="flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-navy hover:bg-navy-light text-gold font-nav text-sm font-bold uppercase tracking-wider transition-colors"
      >
        <Send className="w-4 h-4" /> Continue to Send
      </button>
    </form>
  );
}
