"use client";

import { HomeInquiryForm } from "@/components/HomeInquiryForm";

export function QuoteForm({
  defaultCity,
  selectedProblemProp,
}: {
  defaultCity?: string;
  selectedProblemProp?: string;
}) {
  return (
    <div id="quote-form">
      <HomeInquiryForm
        defaultCity={defaultCity}
        selectedProblemProp={selectedProblemProp}
      />
    </div>
  );
}
