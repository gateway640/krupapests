import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, ShieldCheck } from "lucide-react";
import { SEO_GUIDES, getGuideBySlug } from "@/data/guides";
import { SITE_CONFIG } from "@/data/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return SEO_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    url: absoluteUrl(`/guides/${guide.slug}`),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.chairman,
      jobTitle: SITE_CONFIG.chairmanTitle,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.category, path: `/guides/${guide.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(guide.faqs)} />

      <article className="py-10 lg:py-16 bg-white">
        <div className="section-container max-w-4xl space-y-8">
          <div className="space-y-4 border-b border-emerald-100 pb-6">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f6b33] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Guides
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="rounded-full bg-[#eef7f1] px-3 py-1 text-[#094b23]">
                {guide.category}
              </span>
              <span className="text-slate-500">{guide.readTime}</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5" /> Updated {guide.updatedAt}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{guide.excerpt}</p>

            <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#0f6b33]" />
              <span>
                Technically reviewed by <strong>{SITE_CONFIG.chairman}</strong> ({SITE_CONFIG.brandName} • ISO 9001:2015 &amp; NIPHM-Aligned)
              </span>
            </div>
          </div>

          <div className="space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-2xl font-extrabold text-slate-950">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 pt-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="pt-4">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={guide.faqs} />
          </div>

          <div className="rounded-2xl bg-[#094b23] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#f5b800]">
                Need Genuine Pesticides or Certified Treatment?
              </h3>
              <p className="text-sm text-emerald-100 mt-0.5">
                Speak directly with our technical team at {SITE_CONFIG.phoneDisplay} or request a
                free upfront quote.
              </p>
            </div>
            <Link
              href="/#home-inquiry-form"
              className="rounded-xl bg-[#f5b800] hover:bg-[#d99f00] px-5 py-3 text-sm font-extrabold text-slate-950 shrink-0"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
