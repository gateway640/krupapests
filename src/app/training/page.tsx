import Link from "next/link";
import { GraduationCap, CheckCircle2, Phone, Award, BookOpen } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pest Control & Safe Pesticide Application Training (NIPHM-Aligned) | Krupa",
  description:
    "Hands-on Pest Management Training by Krupa Pest Management (ISO 9001:2015). Learn Integrated Pest Management (IPM), termite engineering, safe pesticide dilution & PCO operations.",
  path: "/training",
  keywords: [
    "pest control training India",
    "NIPHM pest control training",
    "Integrated Pest Management IPM course",
    "pest control operator certification guidance",
    "pesticide safe handling training",
    "Krupa Pest Management training Tirupati",
  ],
});

const MODULES = [
  {
    title: "Module 1: Pest Biology & Identification",
    topics: [
      "Subterranean vs drywood termites & mud-tube forensics",
      "German vs American cockroach breeding & oothecae mapping",
      "Norway rat, roof rat & house mouse runway identification",
      "Aedes, Anopheles & Culex mosquito lifecycle & breeding sources",
    ],
  },
  {
    title: "Module 2: Pesticide Chemistry, Dilution & Safety",
    topics: [
      "WHO / CIB&RC toxicity classes, labels & MSDS interpretation",
      "Non-repellent termiticides (Imidacloprid, Fipronil) vs pyrethroids",
      "Accurate ppm & ml/L dilution math & nozzle calibration",
      "PPE protocols, spill containment & first-aid antidotes",
    ],
  },
  {
    title: "Module 3: Field Equipment & Application Engineering",
    topics: [
      "IS 6313 pre & post-construction anti-termite drill-fill-seal",
      "Cold ULV fogger (10–30 micron) vs thermal fogger operation",
      "Stainless-steel compression sprayers & gel-gun precision baiting",
      "FSSAI, HACCP & ISO commercial audit documentation",
    ],
  },
  {
    title: "Module 4: PCO Business, Ethics & Client Transparency",
    topics: [
      "Upfront 'Price Fixed First' estimation & site inspection",
      "Commercial AMC contract design for hotels, hospitals & warehouses",
      "APCA & NIPHM compliance roadmap for aspiring operators",
      "Customer communication & safety handover briefings",
    ],
  },
];

export default function TrainingPage() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Professional Pest Management & Safe Pesticide Application Training",
    description:
      "Practical training in Integrated Pest Management (IPM), safe pesticide dilution, structural termite engineering, and commercial pest control operations aligned with NIPHM & ISO 9001:2015.",
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      sameAs: SITE_CONFIG.domain,
    },
    url: absoluteUrl("/training"),
  };

  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Training", path: "/training" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#094b23] to-[#0f6b33] text-white py-12 lg:py-16">
        <div className="section-container max-w-5xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5b800] px-3 py-1 text-xs font-extrabold uppercase text-slate-950">
            <GraduationCap className="w-4 h-4" /> Training Division • NIPHM-Aligned Protocols
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Pest Control, Pesticide Safety &amp; IPM Technical Training
          </h1>
          <p className="text-emerald-100 text-base leading-relaxed max-w-3xl">
            Guided by Chairman <strong>{SITE_CONFIG.chairman}</strong> and our ISO 9001:2015
            certified field team in Tirupati, Krupa Pest Management trains technicians, facility
            managers, hospitality housekeeping teams, and aspiring pest control entrepreneurs.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl("Hello Krupa Pest Management, I would like details on upcoming Pest Control & IPM Training batches.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f5b800] hover:bg-[#d99f00] px-5 py-3 text-sm font-extrabold text-slate-950"
            >
              Enquire About Next Training Batch
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-bold text-white border border-white/20"
            >
              <Phone className="w-4 h-4 text-[#f5b800]" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container max-w-5xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MODULES.map((mod) => (
              <div
                key={mod.title}
                className="rounded-2xl border border-emerald-100 bg-[#eef7f1]/40 p-6"
              >
                <h2 className="text-lg font-extrabold text-[#094b23] flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-[#f5b800]" />
                  {mod.title}
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Award className="w-7 h-7 text-[#0f6b33] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-extrabold text-slate-950">
                  Corporate &amp; Apartment Facility Staff Workshops
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  We also run custom 1-day hygiene &amp; safe fogging/pesticide workshops on-site
                  for hospitals, hotels, schools, and gated apartment teams.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="rounded-xl bg-[#0f6b33] hover:bg-[#094b23] px-5 py-3 text-sm font-bold text-white shrink-0"
            >
              Book a Workshop →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
