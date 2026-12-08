import Link from "next/link";
import { ArrowRight, FlaskConical, MapPin, ShieldCheck } from "lucide-react";
import { REGION_GROUPS, SERVICE_LOCATIONS } from "@/data/locations";
import { PESTICIDE_MOLECULES } from "@/data/molecules";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Best Pesticides by City, Town & Village | Vizag, Vijayawada, Tirupati, Hyderabad & AP/Telangana",
  description:
    "Find the best genuine pesticides in Visakhapatnam (Vizag), Vijayawada, Tirupati, Hyderabad, Nellore, Chittoor, Guntur, Rajahmundry, Kurnool & surrounding mandals/villages. Retail packs to commercial wholesale.",
  path: "/best-pesticides-in",
  keywords: [
    "best pesticides in Vizag",
    "best pesticides in Vijayawada",
    "best pesticides in Tirupati",
    "best pesticides in Hyderabad",
    "pesticides Andhra Pradesh Telangana",
    "Fipronil Imidacloprid Bifenthrin dealer",
  ],
});

export default function BestPesticidesHubPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best Pesticides by City, Town & Village — Krupa Pest Management",
    url: absoluteUrl("/best-pesticides-in"),
    itemListElement: SERVICE_LOCATIONS.map((loc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `Best Pesticides in ${loc.city}`,
      url: absoluteUrl(`/best-pesticides-in/${loc.slug}`),
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pesticides", path: "/pesticides" },
          { name: "Best Pesticides by Location", path: "/best-pesticides-in" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#061f18] via-[#08281f] to-[#0b3b2d] text-white py-12 lg:py-16">
        <div className="section-container max-w-5xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold uppercase text-[#061f18]">
            <MapPin className="w-3.5 h-3.5" /> Location-Wise Pesticide Directory ({SERVICE_LOCATIONS.length} Hubs)
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Best Pesticides Across Cities, Towns, Mandals &amp; Villages
          </h1>
          <p className="text-white/80 text-base leading-relaxed max-w-3xl">
            From small home packs (cockroach gel syringes, boric acid, neem Azadirachtin) to heavy
            structural termiticides (Imidacloprid 30.5% SC, Fipronil, Bifenthrin), warehouse
            rodenticides, and Cold ULV foggers—select your city or mandal below for climate-matched
            recommendations and genuine dispatch.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl("Hello Krupa Pest Management, I want pesticide pricing & delivery availability for my city/village.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-wa"
            >
              Order / Check Stock on WhatsApp
            </a>
            <Link href="/pesticides" className="btn-pill btn-pill-gold">
              Browse All {PESTICIDE_MOLECULES.length} Molecules &amp; Products
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#eef5f0]">
        <div className="section-container space-y-10">
          {REGION_GROUPS.map((group) => {
            const groupCities = SERVICE_LOCATIONS.filter((l) => l.regionGroup === group);
            if (groupCities.length === 0) return null;
            return (
              <div key={group} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dbe5df] pb-3">
                  <div>
                    <span className="eyebrow-bar" />
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#08281f]">{group}</h2>
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1b6a50]">
                    {groupCities.length} Cities, Towns &amp; Mandals
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupCities.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/best-pesticides-in/${loc.slug}`}
                      className="group card-lift rounded-[20px] border border-[#dbe5df] bg-white p-5 hover:border-[#1b6a50] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase text-[#1b6a50]">
                          <span>{loc.district}</span>
                          <span className="rounded-full bg-[#eef5f0] px-2 py-0.5 text-[#0b3b2d]">
                            {loc.tier}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-[#08281f] mt-1.5 group-hover:text-[#1b6a50]">
                          Best Pesticides in {loc.city}
                        </h3>
                        <p className="text-xs text-[#56675f] mt-1.5 line-clamp-2">
                          Covers {loc.city} &amp; nearby villages: {loc.nearbyVillages.slice(0, 4).join(", ")}.
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#0b3b2d] group-hover:text-[#1b6a50]">
                        <FlaskConical className="w-3.5 h-3.5 text-[#e9ae22]" /> View Recommended Chemicals &amp; Packs <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="rounded-[24px] bg-[#08281f] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#e9ae22] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Retail, Builder Bulk &amp; PCO Wholesale
              </p>
              <h2 className="text-xl font-extrabold">
                Need a chemical or village not listed above? Call {SITE_CONFIG.phoneDisplay}
              </h2>
              <p className="text-sm text-white/75">
                We dispatch verified CIB&amp;RC public-health chemicals, traps &amp; sprayers across India from Tirupati HQ.
              </p>
            </div>
            <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold shrink-0">
              Call Dispatch Desk
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
