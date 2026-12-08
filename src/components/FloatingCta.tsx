"use client";

import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function FloatingCta() {
  return (
    <>
      {/* Desktop Floating Action Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Krupa Pest Management"
          className="inline-flex items-center gap-2 rounded-full bg-[#168a3e] hover:bg-[#0f6b33] px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          WhatsApp Quote
        </a>
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call Krupa Pest Management"
          className="inline-flex items-center gap-2 rounded-full bg-[#f5b800] hover:bg-[#d99f00] px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
          {SITE_CONFIG.phoneDisplay}
        </a>
      </div>

      {/* Mobile Sticky Bottom Call & WhatsApp Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 border-t border-emerald-200 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex items-center justify-center gap-2 py-3.5 bg-[#0f6b33] text-white text-sm font-extrabold"
        >
          <Phone className="w-4 h-4 text-[#f5b800]" />
          Call {SITE_CONFIG.phoneDisplay}
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 bg-[#f5b800] text-slate-950 text-sm font-extrabold"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Quote
        </a>
      </div>
    </>
  );
}
