import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FlaskConical, MapPin } from "lucide-react";
import { SERVICE_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { getMoleculeBySlug } from "@/data/molecules";
import { PEST_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICE_LOCATIONS.map((loc) => ({ city: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = getLocationBySlug(city);
  if (!loc) return {};

  return buildMetadata({
    title: `Pest Control in ${loc.city}, ${loc.state} | Residential & Commercial Services | Krupa Pest Management`,
    description: `Explore residential and commercial pest control services in ${loc.city}, ${loc.district}, ${loc.state}. Get information about termite, cockroach, bed bug, rodent and mosquito treatments, service areas and a written quote before work begins. Call ${SITE_CONFIG.phoneDisplay}.`,
    path: `/locations/${loc.slug}`,
    keywords: loc.keywords,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = getLocationBySlug(city);
  if (!loc) notFound();

  const topMolecules = loc.recommendedMoleculeSlugs
    .map((s) => getMoleculeBySlug(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: loc.city, path: `/locations/${loc.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(loc.faqs)} />

      <section className="bg-gradient-to-br from-[#eef5f0] to-white border-b border-[#dbe5df] py-10 lg:py-14">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b6a50] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Service Cities, Towns &amp; Mandals
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0b3b2d] px-3 py-1 text-xs font-bold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#e9ae22]" /> {loc.city} • {loc.district}, {loc.state}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e9ae22]/25 px-3 py-1 text-xs font-bold text-[#08281f]">
                <Clock className="w-3.5 h-3.5" /> {loc.responseTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#08281f]">
              {loc.heroTitle}
            </h1>
            <p className="text-base text-[#56675f] leading-relaxed">{loc.intro}</p>

            <div className="flex flex-wrap gap-3">
              <Link href={`/best-pesticides-in/${loc.slug}`} className="btn-pill btn-pill-dark text-sm">
                <FlaskConical className="w-4 h-4 text-[#e9ae22]" /> View Best Pesticides in {loc.city} →
              </Link>
            </div>

            <div className="rounded-[20px] bg-white border border-[#dbe5df] p-5 space-y-4">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1b6a50] mb-2.5">
                  Major Colonies &amp; Wards Covered in {loc.city}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#11241d]">
                  {loc.localities.map((area) => (
                    <div key={area} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1b6a50] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {loc.nearbyVillages.length > 0 && (
                <div className="pt-3 border-t border-[#dbe5df]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#56675f] mb-2">
                    Nearby Towns, Mandals &amp; Villages Served:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.nearbyVillages.map((v) => (
                      <span
                        key={v}
                        className="rounded-full bg-[#eef5f0] border border-[#dcebe2] px-2.5 py-0.5 text-xs font-bold text-[#0b3b2d]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm defaultCity={loc.city} />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#08281f]">
              Common Pest Challenges in {loc.city}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#11241d]">
              {loc.topPestsInCity.map((pest) => (
                <li
                  key={pest}
                  className="rounded-xl border border-[#dbe5df] bg-[#eef5f0]/50 p-3.5 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1b6a50] shrink-0 mt-0.5" />
                  <span>{pest}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-extrabold text-[#08281f] pt-4">
              Why {loc.city} Clients Choose Krupa
            </h3>
            <ul className="space-y-2 text-sm text-[#56675f]">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e9ae22] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Top Recommended Pesticides for this City */}
            <div className="pt-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#08281f]">
                  Genuine Pesticides Supplied in {loc.city}
                </h3>
                <Link
                  href={`/best-pesticides-in/${loc.slug}`}
                  className="text-xs font-extrabold text-[#1b6a50] hover:underline"
                >
                  Full {loc.city} Pesticide Guide →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {topMolecules.map((mol) => (
                  <Link
                    key={mol.slug}
                    href={`/pesticides/molecule/${mol.slug}`}
                    className="rounded-xl border border-[#dbe5df] hover:border-[#1b6a50] px-3 py-2.5 text-xs font-bold text-[#08281f] flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{mol.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#1b6a50] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#08281f] mb-3">
                Services Available in {loc.city}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PEST_SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-xl border border-[#dbe5df] px-3.5 py-2.5 text-sm font-bold text-[#08281f] hover:border-[#1b6a50] hover:text-[#1b6a50]"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[#08281f] mb-3">
                {loc.city} Pest Control FAQs
              </h2>
              <FaqAccordion faqs={loc.faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
