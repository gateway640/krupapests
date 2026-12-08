import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SEO_GUIDES } from "@/data/guides";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Global Pest Control & Pesticide Science Guides | Krupa Pest Management",
  description:
    "In-depth technical guides on pesticides, termiticides (Imidacloprid vs Fipronil), odourless cockroach gels, Bti mosquito larvicides, bed bug protocols & FSSAI audits.",
  path: "/guides",
  keywords: [
    "pesticides guide",
    "pest control blog",
    "Integrated Pest Management guide",
    "termiticides comparison",
    "FSSAI pest control checklist",
  ],
});

export default function GuidesHubPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="section-container max-w-4xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f6b33] px-3 py-1 text-xs font-bold text-white mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#f5b800]" /> E-E-A-T Knowledge Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
            Global Pesticide Science &amp; Pest Management Guides
          </h1>
          <p className="text-slate-600 mt-3 text-base">
            Reviewed by Krupa Pest Management&apos;s NIPHM-aligned technical team—helping homeowners,
            builders, facility auditors, and researchers worldwide choose safe, effective methods.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEO_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs hover:border-[#0f6b33] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0f6b33] mb-2">
                  <span>{guide.category}</span>
                  <span className="text-slate-500">{guide.readTime}</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-950 group-hover:text-[#0f6b33] leading-snug">
                  {guide.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {guide.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#0f6b33]">
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
