"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

type SegmentMode = "home" | "business" | "sales-training";

const PROBLEM_OPTIONS: {
  label: string;
  short: string;
  estimate: string;
  mode: SegmentMode;
}[] = [
  { label: "Termite Control (Pre/Post Construction)", short: "Termite", estimate: "From ₹1,499", mode: "home" },
  { label: "Cockroach Control (Odourless Gel)", short: "Cockroach", estimate: "From ₹799", mode: "home" },
  { label: "Bed Bugs (2-Stage Treatment)", short: "Bed Bugs", estimate: "From ₹1,299", mode: "home" },
  { label: "Rodent / Rat Control", short: "Rodent", estimate: "From ₹999", mode: "home" },
  { label: "Mosquito Fogging & Larvicide", short: "Mosquito", estimate: "From ₹999", mode: "home" },
  { label: "House Fly & General Disinfection", short: "House Fly", estimate: "From ₹899", mode: "home" },
  { label: "Commercial AMC (Hotel / Hospital / Office)", short: "Commercial AMC", estimate: "Free Audit", mode: "business" },
  { label: "Restaurant & Warehouse FSSAI Pest Control", short: "FSSAI Audit", estimate: "Free Audit", mode: "business" },
  { label: "Buy Genuine Pesticides / Sprayers / Foggers", short: "Buy Pesticides", estimate: "Retail & Bulk", mode: "sales-training" },
  { label: "Pest Control & IPM Training (NIPHM-Aligned)", short: "IPM Training", estimate: "Next Batch", mode: "sales-training" },
];

const PROPERTY_MAP: Record<SegmentMode, string[]> = {
  home: ["Apartment / Flat", "Independent House / Villa", "New Construction Plot", "Hostel / PG"],
  business: [
    "Restaurant / Hotel / Kitchen",
    "Commercial Office / Shop",
    "Hospital / Clinic / School",
    "Warehouse / Factory",
  ],
  "sales-training": [
    "Homeowner / Farm Buyer",
    "Pesticide Dealer / PCO Bulk",
    "Apartment Association",
    "Training Trainee / Corporate Staff",
  ],
};

export function QuoteForm({
  defaultCity = "Tirupati",
  selectedProblemProp,
}: {
  defaultCity?: string;
  selectedProblemProp?: string;
}) {
  const [segment, setSegment] = useState<SegmentMode>("home");
  const [problem, setProblem] = useState(PROBLEM_OPTIONS[0].label);
  const [propertyType, setPropertyType] = useState(PROPERTY_MAP.home[0]);
  const [city, setCity] = useState(defaultCity);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const applySelection = (val?: string) => {
      if (!val) return;
      const match = PROBLEM_OPTIONS.find(
        (opt) =>
          opt.label.toLowerCase().includes(val.toLowerCase()) ||
          opt.short.toLowerCase().includes(val.toLowerCase())
      );
      if (match) {
        setSegment(match.mode);
        setProblem(match.label);
        setPropertyType(PROPERTY_MAP[match.mode][0]);
        setSubmitted(false);
      }
    };

    applySelection(selectedProblemProp);

    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      applySelection(custom.detail);
    };
    window.addEventListener("krupa:select-problem", handler);
    return () => window.removeEventListener("krupa:select-problem", handler);
  }, [selectedProblemProp]);

  const handleSegmentChange = (next: SegmentMode) => {
    setSegment(next);
    const firstOpt = PROBLEM_OPTIONS.find((o) => o.mode === next) || PROBLEM_OPTIONS[0];
    setProblem(firstOpt.label);
    setPropertyType(PROPERTY_MAP[next][0]);
  };

  const selectedOption =
    PROBLEM_OPTIONS.find((opt) => opt.label === problem) || PROBLEM_OPTIONS[0];

  const whatsappMessage = `Hello Krupa Pest Management!%0AName: ${
    name || "Customer"
  }%0APhone: ${phone || "Not shared"}%0ARequirement: ${problem}%0AType: ${propertyType}%0ACity/Area: ${city}%0APlease share a fixed upfront quote.`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, problem, propertyType, city }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="quote-form"
      className="rounded-3xl bg-white text-slate-900 shadow-[0_30px_60px_-20px_rgba(6,31,24,0.5)] border border-emerald-100 overflow-hidden"
    >
      {/* Top Status Header matching reference card */}
      <div className="px-5 sm:px-6 pt-5 pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eef6f0] px-3 py-1 text-xs font-bold text-[#0b4a26]">
            <span className="live-dot" aria-hidden="true" />
            Live Quote Desk
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Clock className="w-3.5 h-3.5 text-[#0b4a26]" /> Reply in ~5 mins
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#062815] leading-tight">
            Get a quote — fast &amp; fixed
          </h2>
          <span className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900">
            {selectedOption.estimate}
          </span>
        </div>
      </div>

      {submitted ? (
        <div className="p-6 text-center space-y-4">
          <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-[#0b4a26]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Request Received!</h3>
            <p className="text-sm text-slate-600 mt-1">
              Thank you{name ? `, ${name}` : ""}. Our Krupa Pest Management team logged{" "}
              <strong>{problem}</strong> in <strong>{city}</strong>. Tap WhatsApp below for
              instant fixed pricing.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill flex-1 bg-[#25d366] hover:bg-[#1ebe5d] px-4 py-3 text-sm text-[#062815]"
            >
              <MessageCircle className="w-4 h-4" />
              Send on WhatsApp
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="btn-pill btn-pill-gold flex-1 px-4 py-3 text-sm"
            >
              <Phone className="w-4 h-4" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-bold text-[#0b4a26] underline"
          >
            Submit another requirement
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          {/* Segmented Pill Toggle like reference site */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#eef6f0]" role="tablist">
            {(
              [
                { id: "home", label: "For Homes" },
                { id: "business", label: "Business" },
                { id: "sales-training", label: "Sales / Training" },
              ] as const
            ).map((tab) => {
              const active = segment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSegmentChange(tab.id)}
                  className={`py-2 px-2 rounded-lg text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-white text-[#062815] shadow-xs"
                      : "text-slate-600 hover:text-[#062815]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick-Pick Interactive Chips */}
          <div>
            <p className="text-xs font-bold text-slate-700 mb-1.5">Quick select issue / need:</p>
            <div className="flex flex-wrap gap-1.5">
              {PROBLEM_OPTIONS.filter((o) => o.mode === segment).map((opt) => {
                const isSelected = problem === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setProblem(opt.label)}
                    className={`rounded-full px-3 py-1 text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0b4a26] text-white border-[#0b4a26] shadow-xs scale-[1.02]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0b4a26] hover:bg-[#eef6f0]"
                    }`}
                  >
                    {opt.short}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="quote-problem" className="block text-xs font-bold text-slate-700 mb-1">
              Selected Service / Product
            </label>
            <select
              id="quote-problem"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0b4a26] focus:outline-none focus:ring-2 focus:ring-[#0b4a26]/20 transition-all"
            >
              {PROBLEM_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.label}>
                  {opt.label} ({opt.estimate})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="quote-property" className="block text-xs font-bold text-slate-700 mb-1">
                Property / Buyer Type
              </label>
              <select
                id="quote-property"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#0b4a26] focus:outline-none focus:ring-2 focus:ring-[#0b4a26]/20"
              >
                {PROPERTY_MAP[segment].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-city" className="block text-xs font-bold text-slate-700 mb-1">
                City / Locality
              </label>
              <input
                id="quote-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Tirupati, Hyderabad"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0b4a26] focus:outline-none focus:ring-2 focus:ring-[#0b4a26]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="quote-name" className="block text-xs font-bold text-slate-700 mb-1">
                Your Name
              </label>
              <input
                id="quote-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0b4a26] focus:outline-none focus:ring-2 focus:ring-[#0b4a26]/20"
              />
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-xs font-bold text-slate-700 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id="quote-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 86398 88638"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0b4a26] focus:outline-none focus:ring-2 focus:ring-[#0b4a26]/20"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="btn-pill btn-pill-gold flex-1 px-5 py-3.5 text-sm disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Get Fixed Upfront Quote"}
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello Krupa Pest Management, I need a quote for: ${problem} (${propertyType}) in ${city}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill bg-[#25d366] hover:bg-[#1ebe5d] px-4 py-3.5 text-sm text-[#062815]"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0b4a26]" />
            Price confirmed before work starts • Free inspection above ₹10,000
          </p>
        </form>
      )}
    </div>
  );
}
