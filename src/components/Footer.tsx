import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Globe } from "lucide-react";
import { KrupaLogoMark } from "@/components/PestIcon";
import { SITE_CONFIG } from "@/data/site";
import { PEST_SERVICES } from "@/data/services";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { SERVICE_LOCATIONS } from "@/data/locations";

export function Footer() {
  return (
    <footer className="bg-[#061f18] text-white/75 text-[14.5px]">
      {/* Top Credential Strip */}
      <div className="border-b border-white/10 py-6">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e9ae22]">
              {SITE_CONFIG.motto} • {SITE_CONFIG.taglineHero}
            </p>
            <p className="text-sm text-white/80 mt-1">
              {SITE_CONFIG.legalName} — Led by Chairman {SITE_CONFIG.chairman} (Since{" "}
              {SITE_CONFIG.foundedYear})
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-white">
            <span className="rounded-full bg-white/10 border border-white/10 px-3 py-1">
              ISO 9001:2015
            </span>
            <span className="rounded-full bg-white/10 border border-white/10 px-3 py-1">
              NIPHM Aligned
            </span>
            <span className="rounded-full bg-white/10 border border-white/10 px-3 py-1">
              APCA (Estd. 2004)
            </span>
            <span className="rounded-full bg-white/10 border border-white/10 px-3 py-1">
              BNI® Member
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="section-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white p-1">
              <KrupaLogoMark className="w-10 h-10" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-wide text-white font-[Urbanist,sans-serif]">
                KRUPA <span className="text-[#e9ae22]">PEST</span> MANAGEMENT
              </p>
              <p className="text-xs font-bold text-[#f6d27a]">{SITE_CONFIG.legalName}</p>
              <p className="text-[11px] text-white/60">
                Sales | Service | Training • {SITE_CONFIG.taglineScript}
              </p>
            </div>
          </div>

          <p className="text-sm text-white/70 leading-relaxed max-w-md">
            Your trusted partner for ISO 9001:2015 certified pest control services, genuine
            public-health pesticides, and NIPHM-aligned pest management training since 2015.
          </p>

          <div className="space-y-2.5 text-sm text-white/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#e9ae22] shrink-0 mt-1" />
              <span>{SITE_CONFIG.address.full}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#e9ae22] shrink-0" />
              <a href={SITE_CONFIG.phoneHref} className="font-bold text-white hover:text-[#f6d27a]">
                {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.phoneFormatted}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#e9ae22] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#f6d27a]">
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#e9ae22] shrink-0" />
              <span>www.krupapestmanagement.com</span>
            </div>
          </div>
        </div>

        <nav aria-label="Footer Services">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#e9ae22] mb-4">
            Pest Control Services
          </h2>
          <ul className="space-y-2 text-sm">
            {PEST_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="hover:text-[#f6d27a] transition-colors"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer Pesticides and Training">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#e9ae22] mb-4">
            Pesticides &amp; Training
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/pesticides" className="font-semibold text-white hover:text-[#f6d27a]">
                All Pesticides &amp; Gear
              </Link>
            </li>
            {PESTICIDE_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/pesticides/${cat.slug}`}
                  className="hover:text-[#f6d27a] transition-colors"
                >
                  {cat.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/pesticides/molecule/fipronil-termiticide-and-cockroach-gel" className="hover:text-[#f6d27a]">
                Fipronil (2.92% EC / 5% SC / Gel)
              </Link>
            </li>
            <li>
              <Link href="/pesticides/molecule/imidacloprid-30-5-sc-termiticide" className="hover:text-[#f6d27a]">
                Imidacloprid 30.5% SC
              </Link>
            </li>
            <li className="pt-1">
              <Link href="/best-pesticides-in" className="font-semibold text-[#f6d27a] hover:underline">
                Best Pesticides by City &amp; Village
              </Link>
            </li>
            <li className="pt-1">
              <Link href="/training" className="font-semibold text-[#f6d27a] hover:underline">
                NIPHM-Aligned Training
              </Link>
            </li>
            <li>
              <Link href="/guides" className="hover:text-[#f6d27a]">
                Global Pesticide Guides
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer Locations and Company">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#e9ae22] mb-4">
            Locations &amp; Company
          </h2>
          <ul className="space-y-2 text-sm">
            {SERVICE_LOCATIONS.slice(0, 5).map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="hover:text-[#f6d27a] transition-colors"
                >
                  Pest Control in {loc.city}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/best-pesticides-in/visakhapatnam" className="hover:text-[#f6d27a]">
                Best Pesticides in Vizag
              </Link>
            </li>
            <li>
              <Link href="/best-pesticides-in/vijayawada" className="hover:text-[#f6d27a]">
                Best Pesticides in Vijayawada
              </Link>
            </li>
            <li>
              <Link href="/locations" className="font-semibold text-[#f6d27a] hover:underline">
                All {SERVICE_LOCATIONS.length} Cities, Towns &amp; Villages →
              </Link>
            </li>
            <li className="pt-2">
              <Link href="/about" className="hover:text-[#f6d27a]">
                About Chairman K. Veda
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-[#f6d27a]">
                Price Fixed First Policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#f6d27a]">
                Contact &amp; Dispatch
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 py-5 text-xs text-white/60">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#e9ae22]" />
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
