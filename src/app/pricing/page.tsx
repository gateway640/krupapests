import Link from "next/link";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { PEST_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pest Control Pricing & 'Price Fixed First' Policy | Krupa Pest Management",
  description:
    "Transparent pest control pricing: Termite control from ₹1,499, Cockroach gel from ₹799, Bed bugs from ₹1,299, Rodent & Mosquito control from ₹999. Price confirmed before work begins.",
  path: "/pricing",
  keywords: [
    "pest control charges",
    "termite treatment cost per sq ft",
    "cockroach pest control price",
    "transparent pest control pricing",
  ],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="section-container max-w-4xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5b800] px-3 py-1 text-xs font-extrabold text-slate-950">
            <ShieldCheck className="w-4 h-4" /> Price Fixed First • Zero Hidden Fees
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
            Transparent Pest Control Pricing Guide
          </h1>
          <p className="text-base text-slate-600">
            Final cost depends on square footage (1BHK / 2BHK / 3BHK / Villa / Commercial),
            infestation severity, and warranty period. We confirm your exact fixed price before
            starting any treatment.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-emerald-100">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#094b23] text-white">
                  <tr>
                    <th className="px-4 py-3 font-extrabold">Service</th>
                    <th className="px-4 py-3 font-extrabold">Indicative Start</th>
                    <th className="px-4 py-3 font-extrabold">Warranty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {PEST_SERVICES.map((s) => (
                    <tr key={s.slug} className="hover:bg-emerald-50/40">
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        <Link href={`/services/${s.slug}`} className="hover:text-[#0f6b33]">
                          {s.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 font-extrabold text-[#094b23]">
                        {s.startingPrice}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{s.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl bg-[#eef7f1] border border-emerald-200 p-5 space-y-2 text-sm text-slate-700">
              <p className="font-extrabold text-[#094b23]">Our Inspection &amp; Billing Rules:</p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                <span>Free site inspections for quotes above ₹10,000, pre-construction plots &amp; commercial AMCs.</span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                <span>Any optional visit fee for custom inspections is disclosed upfront prior to dispatch.</span>
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 font-extrabold text-[#0f6b33] pt-1"
              >
                <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay} for exact sq.ft quote
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
