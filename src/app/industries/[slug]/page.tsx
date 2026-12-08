import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Building2 } from "lucide-react";
import { INDUSTRY_SECTORS, getIndustryBySlug } from "@/data/industries";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return INDUSTRY_SECTORS.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return {};

  return buildMetadata({
    title: ind.metaTitle,
    description: ind.metaDescription,
    path: `/industries/${ind.slug}`,
    keywords: ind.keywords,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(ind.faqs)} />

      <section className="bg-[#eef5f0] border-b border-[#dbe5df] py-12 lg:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b6a50] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Pest Control Services
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold text-[#061f18]">
              <Building2 className="w-3.5 h-3.5" /> {ind.badge}
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#08281f]">{ind.heroTitle}</h1>
            <p className="text-base text-[#11241d] leading-relaxed">{ind.overview}</p>

            <div className="rounded-[20px] bg-white border border-[#dbe5df] p-5 space-y-2.5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0b3b2d]">
                Key Pest Risks Addressed
              </h2>
              <ul className="space-y-2 text-sm text-[#56675f]">
                {ind.keyPests.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1b6a50] shrink-0 mt-1" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[24px] border border-[#dbe5df] p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-[#08281f]">
              Compliance &amp; IPM Protocols
            </h2>
            <ul className="space-y-2.5 text-sm text-[#11241d]">
              {ind.complianceAndProtocols.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1b6a50] shrink-0 mt-1" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-[24px] bg-[#08281f] text-white p-6 space-y-2.5">
              <h2 className="text-lg font-extrabold text-[#e9ae22]">Deliverables Included</h2>
              <ul className="space-y-2 text-sm text-white/85">
                {ind.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e9ae22] shrink-0 mt-1" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <FaqAccordion faqs={ind.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
