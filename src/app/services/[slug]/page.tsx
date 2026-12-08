import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck, FlaskConical } from "lucide-react";
import { PEST_SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { PestIcon } from "@/components/PestIcon";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return PEST_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.fullOverview,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      telephone: "+91-8639888638",
      url: SITE_CONFIG.domain,
    },
    areaServed: ["Tirupati", "Hyderabad", "Vijayawada", "Visakhapatnam", "Andhra Pradesh", "Telangana"],
    serviceType: service.name,
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(service.faqs)} />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-10 lg:py-14">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f6b33] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Services
            </Link>

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#0f6b33] text-white flex items-center justify-center shrink-0">
                <PestIcon iconKey={service.iconKey} className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#f5b800] px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                  {service.badge}
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 mt-1">
                  {service.heroHeadline}
                </h1>
              </div>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">{service.fullOverview}</p>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-emerald-200 shadow-md">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-500">Indicative Price</p>
                <p className="text-base font-extrabold text-[#094b23] mt-0.5">
                  {service.startingPrice}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-500">Warranty</p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5">{service.warranty}</p>
              </div>
              <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0f6b33]" /> Duration
                </p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                  {service.treatmentDuration}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-emerald-900 text-white p-4 text-sm flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#f5b800] shrink-0 mt-0.5" />
              <span>
                <strong>Safety Standard:</strong> {service.safetyNote}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
                Scientific Treatment Methods &amp; Step-by-Step Execution
              </h2>
              <div className="space-y-3">
                {service.processSteps.map((step, i) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-emerald-100 bg-slate-50/70 p-4 flex gap-3.5"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#0f6b33] text-[#f5b800] font-extrabold text-sm flex items-center justify-center shrink-0">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-950 mb-3">
                Included Techniques &amp; Ideal Property Types
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-emerald-100 p-4">
                  <h3 className="text-sm font-extrabold text-[#094b23] mb-2">
                    Treatment Techniques
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {service.methods.map((m) => (
                      <li key={m} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-100 p-4">
                  <h3 className="text-sm font-extrabold text-[#094b23] mb-2">Ideal For</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {service.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#f5b800] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-emerald-200 bg-[#eef7f1] p-6">
              <h2 className="text-lg font-extrabold text-slate-950 flex items-center gap-2 mb-3">
                <FlaskConical className="w-5 h-5 text-[#0f6b33]" />
                Approved Pesticides &amp; Active Formulations Used
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {service.chemicalFormulations.map((chem) => (
                  <li key={chem} className="rounded-lg bg-white px-3.5 py-2.5 border border-emerald-100 font-medium">
                    {chem}
                  </li>
                ))}
              </ul>
              <Link
                href="/pesticides"
                className="mt-4 inline-block text-xs font-extrabold text-[#0f6b33] hover:underline"
              >
                Read full pesticide specifications &amp; buy genuine supplies →
              </Link>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-950 mb-3">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
