import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Krupa Pest Management",
  description:
    "Privacy Policy for Krupashield Pest Management (OPC) Private Limited (www.krupapestmanagement.com).",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="section-container max-w-3xl space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-950">Privacy Policy</h1>
        <p>
          <strong>{SITE_CONFIG.legalName}</strong> (&ldquo;{SITE_CONFIG.brandName}&rdquo;)
          respects your privacy. Information submitted via quote forms, phone calls (
          {SITE_CONFIG.phoneDisplay}), WhatsApp, or email ({SITE_CONFIG.email})—such as your name,
          phone number, city, and pest requirement—is used solely to provide upfront estimates,
          schedule pest control services, process pesticide orders, or coordinate training
          inquiries.
        </p>
        <p>
          We never sell or rent customer contact details to third-party telemarketers. For data
          updates or deletion requests, email{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0f6b33] font-bold underline">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
