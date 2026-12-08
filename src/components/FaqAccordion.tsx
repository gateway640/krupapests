"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({
  faqs,
}: {
  faqs: readonly { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="rounded-xl border border-emerald-100 bg-white overflow-hidden shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-900 hover:bg-emerald-50/50 transition-colors"
            >
              <span className="text-sm sm:text-base">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#0f6b33] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-emerald-50">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
