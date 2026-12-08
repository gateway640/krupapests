import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FlaskConical, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { PESTICIDE_CATEGORIES, getPesticideBySlug } from "@/data/pesticides";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return PESTICIDE_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getPesticideBySlug(slug);
  if (!cat) return {};

  return buildMetadata({
    title: cat.metaTitle,
    description: cat.metaDescription,
    path: `/pesticides/${cat.slug}`,
    keywords: cat.keywords,
  });
}

export default async function PesticideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getPesticideBySlug(slug);
  if (!cat) notFound();

  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: cat.name,
    description: cat.summary,
    url: absoluteUrl(`/pesticides/${cat.slug}`),
    itemListElement: cat.activeIngredients.map((ai, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: `${ai.name} (${ai.concentration})`,
        description: `${ai.modeOfAction}. Target pests: ${ai.targetPests}`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: SITE_CONFIG.legalName,
          },
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={productListSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pesticides & Equipment", path: "/pesticides" },
          { name: cat.shortName, path: `/pesticides/${cat.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(cat.faqs)} />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-10 lg:py-14">
        <div className="section-container max-w-5xl space-y-4">
          <Link
            href="/pesticides"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f6b33] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Pesticides Catalog
          </Link>

          <span className="inline-block rounded-full bg-[#f5b800] px-3 py-1 text-xs font-extrabold text-slate-950">
            {cat.categoryType}
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">{cat.headline}</h1>
          <p className="text-base text-slate-700 leading-relaxed max-w-3xl">{cat.summary}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(`Hello Krupa Pest Management, I want price & availability for ${cat.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f6b33] hover:bg-[#094b23] px-5 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="w-4 h-4 text-[#f5b800]" />
              Enquire / Order on WhatsApp
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#f5b800] hover:bg-[#d99f00] px-5 py-3 text-sm font-extrabold text-slate-950"
            >
              <Phone className="w-4 h-4" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container max-w-5xl space-y-10">
          {/* Active Ingredients & Technical Specifications */}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 flex items-center gap-2 mb-5">
              <FlaskConical className="w-6 h-6 text-[#0f6b33]" />
              Key Active Formulations &amp; Technical Profiles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {cat.activeIngredients.map((ai) => (
                <div
                  key={ai.name}
                  className="rounded-2xl border border-emerald-100 bg-slate-50/70 p-5 space-y-2.5"
                >
                  <p className="text-lg font-extrabold text-[#094b23]">{ai.name}</p>
                  <p className="text-xs font-bold text-amber-800 bg-amber-100 inline-block px-2 py-0.5 rounded">
                    {ai.concentration}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong>Mode of Action:</strong> {ai.modeOfAction}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700">
                    <strong>Target Pests:</strong> {ai.targetPests}
                  </p>
                  <p className="text-[11px] font-semibold text-[#0f6b33] pt-1 border-t border-emerald-100">
                    {ai.regulatoryNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Applications + Safety */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-emerald-100 p-6">
              <h2 className="text-lg font-extrabold text-slate-950 mb-3">
                Recommended Applications
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {cat.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
              <h2 className="text-lg font-extrabold text-slate-950 flex items-center gap-2 mb-3">
                <ShieldAlert className="w-5 h-5 text-amber-700" />
                Safety, PPE &amp; Regulatory Compliance
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {cat.safetyAndCompliance.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Dosage Guidance */}
          <div className="rounded-2xl bg-[#094b23] text-white p-6">
            <h2 className="text-lg font-extrabold text-[#f5b800] mb-2">
              Standard Field Dosage &amp; Calibration Principle
            </h2>
            <p className="text-sm text-emerald-100 leading-relaxed">{cat.dosageGuidance}</p>
            <p className="text-xs text-emerald-200 mt-2">
              Always follow the specific registered product label supplied with your batch or attend
              our NIPHM-aligned training workshop before commercial application.
            </p>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
              Pesticide &amp; Usage FAQs
            </h2>
            <FaqAccordion faqs={cat.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
