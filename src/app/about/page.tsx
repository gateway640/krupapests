import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Krupa Pest Management | Chairman K. Veda | Krupashield (OPC) Pvt Ltd",
  description:
    "Established in 2015 under Chairman K. Veda, Krupashield Pest Management (OPC) Private Limited is an ISO 9001:2015 Certified, NIPHM-aligned, APCA & BNI member company based in Tirupati.",
  path: "/about",
  keywords: [
    "Krupashield Pest Management OPC Private Limited",
    "K. Veda Chairman Krupa Pest Management",
    "ISO 9001 2015 pest control company Tirupati",
    "Andhra Pest Control Association APCA",
    "NIPHM pest control company",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f6b33] px-3 py-1 text-xs font-bold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f5b800]" />
              Serving Since {SITE_CONFIG.foundedYear} • Registered Trademark ®
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              {SITE_CONFIG.legalName}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">
              Founded in <strong>2015</strong> and led by Chairman{" "}
              <strong>{SITE_CONFIG.chairman}</strong>, <strong>{SITE_CONFIG.brandName}</strong>{" "}
              stands for <em>&ldquo;{SITE_CONFIG.taglineHero}&rdquo;</em>—protecting homes,
              hospitals, food businesses, and industrial campuses across India through{" "}
              <strong>Sales, Service, and Training</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f6b33] px-5 py-3 text-sm font-bold text-white"
              >
                <Phone className="w-4 h-4 text-[#f5b800]" /> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0f6b33] px-5 py-3 text-sm font-bold text-[#094b23]"
              >
                Visit Tirupati HQ
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-emerald-200 bg-white p-3 shadow-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/krupa-banner.jpg"
                  alt="Krupa Pest Management Official Banner — K. Veda Chairman, Since 2015, ISO 9001:2015, NIPHM, APCA, BNI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.certifications.map((cert) => (
              <div
                key={cert.code}
                className="rounded-2xl border border-emerald-100 bg-[#eef7f1]/40 p-5"
              >
                <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0f6b33] mb-2">
                  <BadgeCheck className="w-5 h-5 text-[#f5b800]" /> {cert.code}
                </p>
                <h2 className="text-base font-extrabold text-slate-900">{cert.title}</h2>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl border border-emerald-100 p-6 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-950 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#0f6b33]" /> Our Core Commitments
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                  <span>
                    <strong>Science-Backed IPM:</strong> We apply non-repellent termiticides,
                    odourless kitchen gels, and WHO-aligned vector controls rather than hazardous
                    guesswork spraying.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                  <span>
                    <strong>Upfront Transparency:</strong> Price fixed first in writing before
                    technicians begin work.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6b33] shrink-0 mt-1" />
                  <span>
                    <strong>Empowering Industry Standards:</strong> Through our Training and Sales
                    divisions, we elevate safe pesticide handling across Andhra Pradesh and India.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#094b23] text-white p-6 space-y-3">
              <h2 className="text-xl font-extrabold text-[#f5b800] flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Corporate Headquarters
              </h2>
              <p className="text-sm font-bold">{SITE_CONFIG.legalName}</p>
              <p className="text-sm text-emerald-100 leading-relaxed">{SITE_CONFIG.address.full}</p>
              <p className="text-sm text-emerald-100">
                Phone: <strong className="text-white">{SITE_CONFIG.phoneDisplay}</strong> • Email:{" "}
                <strong className="text-white">{SITE_CONFIG.email}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
