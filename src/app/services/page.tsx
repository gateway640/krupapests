import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { PEST_SERVICES } from "@/data/services";
import { INDUSTRY_SECTORS } from "@/data/industries";
import { SITE_CONFIG } from "@/data/site";
import { PestIcon } from "@/components/PestIcon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pest Control Services | Termite, Cockroach, Rodent, Bed Bugs & Mosquito",
  description:
    "Explore ISO 9001:2015 certified residential & commercial pest control services by Krupa Pest Management: Termite, Rodent, Cockroach (Odourless Gel), Bed Bugs, House Fly, Mosquito & AMC.",
  path: "/services",
  keywords: [
    "pest control services",
    "termite control",
    "cockroach odourless gel",
    "rodent control",
    "bed bugs eradication",
    "house fly control",
    "mosquito fogging",
    "commercial pest control AMC",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#062815] to-[#0b4a26] text-white py-12 lg:py-16">
        <div className="section-container">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5b800] px-3 py-1 text-xs font-extrabold text-[#062815] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              ISO 9001:2015 &amp; NIPHM-Aligned Treatments
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Complete Residential &amp; Commercial Pest Control Services
            </h1>
            <p className="text-emerald-100 mt-3 text-base leading-relaxed">
              From odourless same-day kitchen cockroach gel to 10-year anti-termite structural
              barriers and FSSAI-ready commercial AMCs, every treatment starts with an upfront
              fixed quote.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#eef6f0]/50">
        <div className="section-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {PEST_SERVICES.map((service, i) => (
            <Reveal key={service.slug} delayMs={i * 45}>
              <div className="group card-lift rounded-2xl border border-emerald-100 bg-white overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062815]/80 via-[#062815]/20 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#f5b800] px-3 py-1 text-[11px] font-extrabold text-[#062815]">
                      {service.badge}
                    </span>
                    <div className="absolute bottom-3 right-4 w-12 h-12 rounded-[14px] bg-[#0b3b2d] text-[#e9ae22] flex items-center justify-center shadow-lg">
                      <PestIcon iconKey={service.iconKey} className="w-7 h-7" />
                    </div>
                  </div>

                  <div className="p-6 pb-3">
                    <h2 className="text-xl font-extrabold text-[#08281f]">{service.name}</h2>
                    <p className="text-sm text-[#56675f] mt-2 leading-relaxed">{service.fullOverview}</p>

                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {service.methods.slice(0, 3).map((m) => (
                        <li key={m} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0b4a26] shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      Starting Price •{" "}
                      <span className="text-[#0b4a26] font-semibold">{service.warranty}</span>
                    </p>
                    <p className="text-base font-extrabold text-[#062815]">
                      {service.startingPrice}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="btn-pill border border-emerald-200 px-3.5 py-2 text-xs text-[#062815] hover:bg-emerald-50"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn-pill bg-[#0b4a26] hover:bg-[#062815] px-4 py-2 text-xs text-white"
                    >
                      Full Protocol <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Dedicated Industries & Sectors Hub */}
        <div className="section-container mt-14">
          <div className="rounded-[24px] bg-white border border-[#dbe5df] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#08281f] mb-2">
              Industry-Specific Pest Management &amp; AMC Programs
            </h2>
            <p className="text-sm text-[#56675f] mb-5">
              Select your property or business sector for tailored compliance checklists and SLA
              coverage:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INDUSTRY_SECTORS.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="card-lift rounded-[16px] border border-[#dcebe2] bg-[#eef5f0]/60 p-4 hover:bg-white hover:border-[#1b6a50]"
                >
                  <span className="inline-block rounded-full bg-[#e9ae22] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#061f18]">
                    {ind.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-[#08281f] mt-2">{ind.name}</h3>
                  <p className="text-xs text-[#56675f] mt-1 line-clamp-2">{ind.overview}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
