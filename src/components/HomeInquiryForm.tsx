"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const FIELD_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#dbe5df] bg-white px-3.5 py-3 text-sm text-[#11241d] placeholder:text-[#9aa9a1] focus:border-[#1b6a50] focus:outline-none focus:ring-2 focus:ring-[#1b6a50]/15";

const SERVICE_OPTIONS = [
  "Home pest control",
  "Termite control",
  "Cockroach control",
  "Bed bug treatment",
  "Rat & rodent control",
  "Commercial pest control / AMC",
  "Anti-termite for construction",
  "Pesticide supply enquiry",
];

export function HomeInquiryForm({
  defaultCity = "",
  selectedProblemProp,
}: {
  defaultCity?: string;
  selectedProblemProp?: string;
}) {
  const [service, setService] = useState("");

  useEffect(() => {
    const handleServiceSelection = (event: Event) => {
      const keyword = (event as CustomEvent<string>).detail.toLowerCase();
      const aliases: Record<string, string> = {
        "bed bugs": "Bed bug treatment",
        "commercial amc": "Commercial pest control / AMC",
        "fssai audit": "Commercial pest control / AMC",
        "buy pesticides": "Pesticide supply enquiry",
        "house fly": "Home pest control",
      };
      const matchedService =
        aliases[keyword] ??
        SERVICE_OPTIONS.find((option) => option.toLowerCase().includes(keyword));
      if (matchedService) setService(matchedService);
    };

    window.addEventListener("krupa:select-problem", handleServiceSelection);
    return () => window.removeEventListener("krupa:select-problem", handleServiceSelection);
  }, []);

  useEffect(() => {
    if (!selectedProblemProp) return;
    const keyword = selectedProblemProp.toLowerCase();
    const aliases: Record<string, string> = {
      "bed bugs": "Bed bug treatment",
      "commercial amc": "Commercial pest control / AMC",
      "fssai audit": "Commercial pest control / AMC",
      "buy pesticides": "Pesticide supply enquiry",
      "house fly": "Home pest control",
    };
    const matched =
      aliases[keyword] ??
      SERVICE_OPTIONS.find((option) => option.toLowerCase().includes(keyword));
    if (matched) setService(matched);
  }, [selectedProblemProp]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enquiry = [
      "Hello Krupa Pest Management, I would like to request a service enquiry.",
      `Name: ${formData.get("name")}`,
      `Mobile: ${formData.get("phone")}`,
      `Company / property: ${formData.get("propertyName") || "Not provided"}`,
      `Property type: ${formData.get("propertyType")}`,
      `Area / locality: ${formData.get("locality")}`,
      `Approx. size: ${formData.get("size") || "Not provided"} sq ft`,
      `Service needed: ${formData.get("service")}`,
      `Preferred visit time: ${formData.get("visitTime")}`,
    ].join("\n");

    window.location.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(enquiry)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      id="home-inquiry-form"
      className="rounded-3xl border border-[#dbe5df] bg-white p-5 shadow-[0_24px_50px_-24px_rgba(6,31,24,0.5)] sm:p-6"
    >
      <h2 className="text-xl font-extrabold text-[#08281f] sm:text-2xl">
        Send an enquiry — home or business
      </h2>
      <p className="mt-1.5 text-sm text-[#56675f]">
        Share a few details and send your request to our team.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
        <label className="text-xs font-bold text-[#11241d]">
          Your name
          <input
            className={FIELD_CLASS}
            name="name"
            placeholder="e.g. Ravi"
            autoComplete="name"
            required
          />
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Mobile number
          <input
            className={FIELD_CLASS}
            name="phone"
            type="tel"
            placeholder="+91 98XXX XXXXX"
            autoComplete="tel"
            pattern="[0-9+() -]{10,}"
            required
          />
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Company / property name <span className="font-normal text-[#718078]">(optional)</span>
          <input
            className={FIELD_CLASS}
            name="propertyName"
            autoComplete="organization"
          />
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Property type
          <select className={FIELD_CLASS} name="propertyType" defaultValue="" required>
            <option value="" disabled>
              Select property type
            </option>
            <option>Apartment / Flat</option>
            <option>Independent house / Villa</option>
            <option>Office / Shop</option>
            <option>Restaurant / Hotel</option>
            <option>Hospital / School</option>
            <option>Warehouse / Factory</option>
            <option>Other</option>
          </select>
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Area / locality
          <input
            className={FIELD_CLASS}
            name="locality"
            defaultValue={defaultCity}
            placeholder="e.g. Kukatpally, Madhapur"
            autoComplete="address-level2"
            required
          />
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Approx. size (sq ft) <span className="font-normal text-[#718078]">(optional)</span>
          <input
            className={FIELD_CLASS}
            name="size"
            type="number"
            min="1"
            placeholder="e.g. 2,000"
          />
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Service needed
          <select
            className={FIELD_CLASS}
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
          >
            <option value="" disabled>
              Select service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-[#11241d]">
          Preferred visit time
          <select className={FIELD_CLASS} name="visitTime" defaultValue="" required>
            <option value="" disabled>
              Select a time
            </option>
            <option>Morning (7 AM–12 PM)</option>
            <option>Afternoon (12 PM–5 PM)</option>
            <option>Evening (5 PM–10 PM)</option>
            <option>Flexible</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e9ae22] px-5 py-3.5 text-base font-extrabold text-[#061f18] shadow-[0_8px_18px_-8px_rgba(169,122,12,0.65)] transition-colors hover:bg-[#f6c443]"
      >
        <Send className="h-4 w-4" />
        Send Enquiry
      </button>
      <p className="mt-2 text-center text-xs text-[#718078]">
        Your enquiry opens in WhatsApp for you to send.
      </p>
    </form>
  );
}
