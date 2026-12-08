import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FlaskConical, Globe, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { PESTICIDE_MOLECULES, getMoleculeBySlug } from "@/data/molecules";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return PESTICIDE_MOLECULES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mol = getMoleculeBySlug(slug);
  if (!mol) return {};

  return buildMetadata({
    title: mol.metaTitle,
    description: mol.metaDescription,
    path: `/pesticides/molecule/${mol.slug}`,
    keywords: mol.keywords,
  });
}

export default async function MoleculeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mol = getMoleculeBySlug(slug);
  if (!mol) notFound();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: mol.name,
    category: mol.pesticideType,
    description: `${mol.overview} Formulations: ${mol.commonFormulations}`,
    url: absoluteUrl(`/pesticides/molecule/${mol.slug}`),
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
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pesticides", path: "/pesticides" },
          { name: mol.name, path: `/pesticides/molecule/${mol.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(mol.faqs)} />

      <section className="bg-gradient-to-br from-[#061f18] to-[#0b3b2d] text-white py-12 lg:py-16">
        <div className="section-container max-w-5xl space-y-4">
          <Link
            href="/pesticides"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f6d27a] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Pesticides &amp; Active Ingredients Hub
          </Link>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold text-[#061f18]">
              {mol.pesticideType}
            </span>
            <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-white">
              {mol.chemicalClass}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold">{mol.name}</h1>
          <p className="text-white/80 text-base leading-relaxed max-w-3xl">{mol.overview}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(`Hello Krupa Pest Management, I need price & stock details for ${mol.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-wa"
            >
              <MessageCircle className="w-4 h-4" /> Enquire / Order on WhatsApp
            </a>
            <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold">
              <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container max-w-5xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-[20px] border border-[#dbe5df] bg-[#eef5f0]/50 p-5">
              <p className="text-xs font-extrabold uppercase text-[#1b6a50]">Common Formulations</p>
              <p className="text-sm font-bold text-[#08281f] mt-1">{mol.commonFormulations}</p>
            </div>
            <div className="rounded-[20px] border border-[#dbe5df] bg-[#eef5f0]/50 p-5">
              <p className="text-xs font-extrabold uppercase text-[#1b6a50]">WHO / Safety Class</p>
              <p className="text-sm font-bold text-[#08281f] mt-1">{mol.whoClass}</p>
            </div>
            <div className="rounded-[20px] border border-[#dbe5df] bg-[#eef5f0]/50 p-5">
              <p className="text-xs font-extrabold uppercase text-[#1b6a50]">Target Pests</p>
              <p className="text-sm font-bold text-[#08281f] mt-1">{mol.targetPests.join(" • ")}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] border border-[#dbe5df] p-6 space-y-3">
              <h2 className="text-xl font-extrabold text-[#08281f] flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-[#1b6a50]" /> Mode of Action &amp; Biology
              </h2>
              <p className="text-sm text-[#56675f] leading-relaxed">{mol.howItWorks}</p>
              <h3 className="text-base font-extrabold text-[#08281f] pt-2">
                Field Dilution &amp; Application
              </h3>
              <p className="text-sm text-[#56675f] leading-relaxed">{mol.dilutionAndUse}</p>
            </div>

            <div className="space-y-6">
              <div className="rounded-[24px] border border-[#dbe5df] bg-[#eef5f0] p-6 space-y-2">
                <h2 className="text-lg font-extrabold text-[#08281f] flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#1b6a50]" /> Global &amp; India Regulatory Context
                </h2>
                <p className="text-sm text-[#11241d] leading-relaxed">{mol.globalAndIndiaContext}</p>
              </div>

              <div className="rounded-[24px] border border-amber-200 bg-amber-50/70 p-6 space-y-2.5">
                <h2 className="text-lg font-extrabold text-[#08281f] flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-700" /> Mandatory Safety Precautions
                </h2>
                <ul className="space-y-2 text-sm text-[#11241d]">
                  {mol.safetyPrecautions.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#08281f] mb-4">
              {mol.name} — Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={mol.faqs} />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/services/${mol.relatedServiceSlug}`} className="btn-pill btn-pill-dark">
              Book Professional Treatment Using This →
            </Link>
            <Link href={`/pesticides/${mol.relatedCategorySlug}`} className="btn-pill btn-pill-outline">
              View Related Category
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
