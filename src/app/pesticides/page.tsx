import Link from "next/link";
import { Phone, ShieldCheck, FlaskConical, BookOpen, MapPin } from "lucide-react";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { PESTICIDE_MOLECULES } from "@/data/molecules";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { PesticideSearchGrid } from "@/components/PesticideSearchGrid";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Pesticides Sales & Encyclopedia | Fipronil, Imidacloprid, Bifenthrin, Bio-Pesticides & Hardware",
  description:
    "Buy genuine public-health pesticides, small home packs & wholesale sprays: Fipronil (2.92% EC, 5% SC, 0.05% Gel), Imidacloprid 30.5% SC, Bifenthrin, Chlorantraniliprole, Boric Acid, Bti, Azadirachtin Neem, Rodenticides & Cold ULV Foggers.",
  path: "/pesticides",
  keywords: [
    "pesticides",
    "fipronil insecticide",
    "imidacloprid 30.5 SC",
    "buy pesticides India",
    "public health pesticides",
    "termiticide chemical",
    "cockroach gel pesticide",
    "rodenticide bromadiolone",
    "mosquito larvicide Bti Temephos",
    "bio pesticides neem oil Spinosad Beauveria",
    "pest control sprayer fogger",
  ],
});

export default function PesticidesHubPage() {
  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Krupa Pest Management Pesticides, Molecules & Equipment Catalog",
    url: absoluteUrl("/pesticides"),
    itemListElement: [
      ...PESTICIDE_CATEGORIES.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cat.name,
        url: absoluteUrl(`/pesticides/${cat.slug}`),
      })),
      ...PESTICIDE_MOLECULES.map((mol, idx) => ({
        "@type": "ListItem",
        position: PESTICIDE_CATEGORIES.length + idx + 1,
        name: mol.name,
        url: absoluteUrl(`/pesticides/molecule/${mol.slug}`),
      })),
    ],
  };

  return (
    <>
      <JsonLd data={catalogSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pesticides & Equipment", path: "/pesticides" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#061f18] via-[#08281f] to-[#0b3b2d] text-white py-12 lg:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold uppercase text-[#061f18]">
              <FlaskConical className="w-3.5 h-3.5" /> Sales Division &amp; {PESTICIDE_MOLECULES.length}+ Molecules Encyclopedia
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Genuine Public-Health Pesticides, Bio-Pesticides &amp; Sprayers
            </h1>
            <p className="text-white/80 text-base leading-relaxed max-w-2xl">
              From small household cockroach gels, boric acid, and neem sprays to commercial
              Fipronil, Imidacloprid 30.5% SC, Bifenthrin, Chlorantraniliprole, rodenticides, and
              Cold ULV foggers—explore verified stock and global technical safety sheets.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl("Hello Krupa Pest Management, I want to inquire about buying pesticides / sprayers.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-wa"
              >
                Order / Wholesale Enquiry on WhatsApp
              </a>
              <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold">
                <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-[24px] bg-white/10 border border-white/20 p-5 space-y-3 text-sm">
            <p className="font-extrabold text-[#f6d27a] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Why Buy From Krupa?
            </p>
            <ul className="space-y-2 text-white/85 text-xs sm:text-sm">
              <li>• 100% genuine, sealed CIB&amp;RC-registered formulations</li>
              <li>• Exact dilution, nozzle calibration &amp; safety MSDS guidance</li>
              <li>• Small retail packs &amp; wholesale builder / mill / municipal supply</li>
              <li>• Supported by NIPHM-aligned technical experts since 2015</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#eef5f0]/60">
        <div className="section-container">
          <div className="mb-8">
            <span className="eyebrow-bar" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#08281f]">
              Search Every Pesticide, Chemical, Bio-Agent &amp; Machine
            </h2>
            <p className="text-sm text-[#56675f] mt-1">
              Type any active salt (Fipronil, Imidacloprid, Bifenthrin, Spinosad, Boric Acid, Bti) or pest below.
            </p>
          </div>

          <PesticideSearchGrid
            categories={PESTICIDE_CATEGORIES}
            molecules={PESTICIDE_MOLECULES}
          />

          {/* City-wise Quick Hub Banner */}
          <div className="mt-12 rounded-[24px] border border-[#dbe5df] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#08281f] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#1b6a50]" /> Best Pesticides by City, Town &amp; Village ({SERVICE_LOCATIONS.length} Hubs)
                </h2>
                <p className="text-xs text-[#56675f]">
                  Explore tailored pesticide recommendations by climate and crops across AP, Telangana &amp; South India:
                </p>
              </div>
              <Link href="/best-pesticides-in" className="btn-pill btn-pill-dark text-xs">
                View All {SERVICE_LOCATIONS.length} Cities &amp; Mandals →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICE_LOCATIONS.slice(0, 14).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/best-pesticides-in/${loc.slug}`}
                  className="rounded-full border border-[#dcebe2] bg-[#eef5f0] hover:bg-[#0b3b2d] hover:text-white px-3 py-1.5 text-xs font-bold text-[#08281f] transition-colors"
                >
                  Best Pesticides in {loc.city}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-[24px] border border-[#dbe5df] bg-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <BookOpen className="w-6 h-6 text-[#1b6a50] shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-extrabold text-[#08281f]">
                  Looking for Deep Scientific Comparisons &amp; Global IPM Standards?
                </h3>
                <p className="text-sm text-[#56675f]">
                  Read our long-form guides comparing Imidacloprid vs Fipronil, WHO toxicity classes,
                  and Integrated Pest Management protocols.
                </p>
              </div>
            </div>
            <Link
              href="/guides/complete-guide-to-pesticides-safe-use-classification-ipm"
              className="btn-pill btn-pill-dark text-sm shrink-0"
            >
              Read Pesticide Science Guide →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
