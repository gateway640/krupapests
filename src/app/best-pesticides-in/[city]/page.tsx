import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { PESTICIDE_MOLECULES, getMoleculeBySlug } from "@/data/molecules";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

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
    title: `Best Pesticides in ${loc.city} (${loc.district}) | Genuine Chemicals & Supply | Krupa`,
    description: `Order or explore the best pesticides in ${loc.city}, ${loc.district} (${loc.state}): Fipronil, Imidacloprid 30.5% SC, Bifenthrin, Bromadiolone, Bti, Azadirachtin Neem, gels & ULV foggers. Serving ${loc.city} & ${loc.nearbyVillages.slice(0, 3).join(", ")}.`,
    path: `/best-pesticides-in/${loc.slug}`,
    keywords: [
      `best pesticides in ${loc.city}`,
      `pesticide shop in ${loc.city}`,
      `fipronil in ${loc.city}`,
      `imidacloprid termiticide ${loc.city}`,
      `cockroach gel ${loc.city}`,
      `rat killer chemical ${loc.city}`,
      `organic bio pesticides ${loc.city}`,
      ...loc.nearbyVillages.map((v) => `pesticides in ${v}`),
    ],
  });
}

export default async function BestPesticidesInCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = getLocationBySlug(city);
  if (!loc) notFound();

  const recommendedMolecules = loc.recommendedMoleculeSlugs
    .map((s) => getMoleculeBySlug(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const otherMolecules = PESTICIDE_MOLECULES.filter(
    (m) => !loc.recommendedMoleculeSlugs.includes(m.slug)
  );

  const nearbySiblingCities = SERVICE_LOCATIONS.filter(
    (other) => other.regionGroup === loc.regionGroup && other.slug !== loc.slug
  ).slice(0, 8);

  const localFaqs = [
    ...loc.faqs,
    {
      question: `Which small domestic pesticides vs bulk commercial pesticides do you supply for ${loc.city}?`,
      answer: `For homes, kitchens, and small gardens in ${loc.city}, we recommend targeted syringe gels (Fipronil 0.05%, Indoxacarb 0.6%), boric acid crack powder, food-grade Diatomaceous Earth, and Azadirachtin neem oil. For builders, hospitals, mills, and warehouses, we supply Imidacloprid 30.5% SC, Bifenthrin 2.5% EC, Bromadiolone wax blocks, tamper-proof bait stations, UV fly catchers, and ULV foggers.`,
    },
    {
      question: `Do you dispatch pesticides to villages and mandals around ${loc.city}?`,
      answer: `Yes! Alongside ${loc.city} urban wards (${loc.localities.slice(0, 3).join(", ")}), we support buyers, farmers, clinics, and builders in surrounding mandals and villages including ${loc.nearbyVillages.join(", ")}.`,
    },
  ];

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Best Pesticides Recommended for ${loc.city}, ${loc.state}`,
    url: absoluteUrl(`/best-pesticides-in/${loc.slug}`),
    itemListElement: recommendedMolecules.map((mol, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: mol.name,
      url: absoluteUrl(`/pesticides/molecule/${mol.slug}`),
    })),
  };

  return (
    <>
      <JsonLd data={listSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pesticides", path: "/pesticides" },
          { name: "Best Pesticides by City", path: "/best-pesticides-in" },
          { name: loc.city, path: `/best-pesticides-in/${loc.slug}` },
        ])}
      />
      <JsonLd data={getFaqSchema(localFaqs)} />

      {/* Dark Hero matching Reference Palette */}
      <section className="bg-gradient-to-br from-[#061f18] via-[#08281f] to-[#0b3b2d] text-white py-10 lg:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href="/best-pesticides-in"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f6d27a] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Cities &amp; Mandals Directory
            </Link>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold text-[#061f18]">
                <MapPin className="w-3.5 h-3.5" /> {loc.city} • {loc.district}, {loc.state}
              </span>
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-white">
                {loc.responseTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
              Best Pesticides in {loc.city} — Genuine Chemicals, Bio-Pesticides &amp; Hardware
            </h1>

            <p className="text-white/80 text-base leading-relaxed">
              Explore pesticide categories and active-ingredient information for buyers in {loc.city}, {loc.district}, {loc.state}. Recommendations depend on the target pest, intended use and locally registered product label; confirm current formulation, pack size, availability and delivery options with our team before ordering.
            </p>

            <div className="rounded-[20px] bg-white/8 border border-white/15 p-4 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#f6d27a]">
                Why {loc.city} ({loc.district}) Chooses These Formulations:
              </p>
              <ul className="space-y-1.5 text-sm text-white/90">
                {loc.pesticideDemandHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e9ae22] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello Krupa Pest Management, I need the best pesticides / bulk pricing in ${loc.city} (${loc.district}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-wa"
              >
                <MessageCircle className="w-4 h-4" /> Order for {loc.city} on WhatsApp
              </a>
              <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold">
                <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href={`/locations/${loc.slug}`}
                className="btn-pill bg-white/10 text-white border border-white/20 hover:bg-white/20"
              >
                Book Service Technicians in {loc.city} →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm defaultCity={loc.city} />
          </div>
        </div>
      </section>

      {/* Recommended Molecules for this City/Climate */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container space-y-10">
          <div>
            <span className="eyebrow-bar" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#08281f]">
              Top-Recommended Pesticides for {loc.city} Homes, Farms &amp; Businesses
            </h2>
            <p className="text-sm text-[#56675f] mt-1">
              Click any active molecule or product below for exact dilution math, WHO/EPA/CIB&amp;RC safety precautions, and wholesale/retail enquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendedMolecules.map((mol) => (
              <Link
                key={mol.slug}
                href={`/pesticides/molecule/${mol.slug}`}
                className="group card-lift rounded-[24px] border border-[#dbe5df] bg-[#eef5f0]/40 p-6 flex flex-col justify-between hover:border-[#1b6a50] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0b3b2d] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                      <FlaskConical className="w-3 h-3 text-[#e9ae22]" /> Top Pick in {loc.city}
                    </span>
                    {mol.scale && (
                      <span className="text-[10.5px] font-bold text-[#1b6a50]">{mol.scale}</span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#08281f] group-hover:text-[#1b6a50]">
                    {mol.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#1b6a50] mt-1">{mol.commonFormulations}</p>
                  <p className="text-xs sm:text-sm text-[#56675f] mt-2 line-clamp-3">{mol.overview}</p>
                </div>
                <span className="mt-4 pt-3 border-t border-[#dbe5df] inline-flex items-center justify-between text-xs font-extrabold text-[#08281f] group-hover:text-[#1b6a50]">
                  <span>Dosage &amp; Order for {loc.city}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {/* Local Wards + Small Surrounding Villages Covered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] border border-[#dbe5df] bg-[#eef5f0] p-6">
              <h2 className="text-lg font-extrabold text-[#08281f] mb-3">
                Urban Colonies &amp; Commercial Zones in {loc.city}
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

            <div className="rounded-[24px] border border-[#dbe5df] bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#08281f] mb-3">
                Nearby Towns, Mandals &amp; Villages Served Around {loc.city}
              </h2>
              <div className="flex flex-wrap gap-2">
                {loc.nearbyVillages.map((village) => (
                  <span
                    key={village}
                    className="rounded-full border border-[#dcebe2] bg-[#eef5f0] px-3 py-1 text-xs font-bold text-[#0b3b2d]"
                  >
                    {village}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#56675f] mt-4">
                Whether you need small home-use cockroach gels and neem sprays or bulk agro-public-health crates delivered to villages around {loc.city}, contact {SITE_CONFIG.phoneDisplay}.
              </p>
            </div>
          </div>

          {/* Complete Small-to-Large Catalog Available for City */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#08281f]">
              Full Pesticide &amp; Equipment Catalog Available in {loc.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {otherMolecules.map((mol) => (
                <Link
                  key={mol.slug}
                  href={`/pesticides/molecule/${mol.slug}`}
                  className="rounded-[16px] border border-[#dbe5df] bg-white px-4 py-3 hover:border-[#1b6a50] hover:bg-[#eef5f0]/40 transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#08281f] truncate">{mol.name}</p>
                    <p className="text-[11px] text-[#56675f] truncate">{mol.pesticideType}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1b6a50] shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Categories + FAQs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-[24px] bg-[#08281f] text-white p-6 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#e9ae22] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Browse by Category
              </p>
              <div className="space-y-2">
                {PESTICIDE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/pesticides/${cat.slug}`}
                    className="flex items-center justify-between rounded-xl bg-white/8 hover:bg-white/15 px-3.5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    <span>{cat.shortName}</span>
                    <ArrowRight className="w-4 h-4 text-[#e9ae22]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#08281f]">
                Pesticide &amp; Pest Control FAQs for {loc.city}
              </h2>
              <FaqAccordion faqs={localFaqs} />
            </div>
          </div>

          {nearbySiblingCities.length > 0 && (
            <div className="rounded-[24px] border border-[#dbe5df] bg-[#eef5f0]/60 p-6">
              <h2 className="text-base font-extrabold text-[#08281f] mb-3">
                Other Nearby Towns &amp; Mandals in {loc.regionGroup}
              </h2>
              <div className="flex flex-wrap gap-2">
                {nearbySiblingCities.map((sib) => (
                  <Link
                    key={sib.slug}
                    href={`/best-pesticides-in/${sib.slug}`}
                    className="rounded-full bg-white border border-[#dbe5df] hover:border-[#1b6a50] px-3.5 py-1.5 text-xs font-bold text-[#08281f]"
                  >
                    Best Pesticides in {sib.city} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
