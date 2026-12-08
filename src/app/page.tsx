import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  Home as HomeIcon,
  Hospital,
  Hotel,
  MapPin,
  School,
  ShieldCheck,
  Store,
  Utensils,
  Warehouse,
} from "lucide-react";
import { PestIcon } from "@/components/PestIcon";
import { HomeInquiryForm } from "@/components/HomeInquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import {
  AnimatedStatsBar,
  ReviewsCarouselSection,
  SpotSignsSection,
} from "@/components/HomeInteractiveBlocks";
import { SITE_CONFIG } from "@/data/site";
import { PEST_SERVICES } from "@/data/services";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { PESTICIDE_MOLECULES } from "@/data/molecules";
import { INDUSTRY_SECTORS } from "@/data/industries";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { SEO_GUIDES } from "@/data/guides";
import { buildMetadata, getFaqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Krupa Pest Management | Pest Control Services & Pesticide Sales Since 2015",
  description:
    "Your trusted partner for pest control services and pesticide supply. Enquire about termite, cockroach, rodent, bed bug, house fly and mosquito treatments. Call 08639888638.",
  path: "/",
  keywords: [
    "Krupa Pest Management",
    "Krupa Pest Control",
    "pest control services Tirupati Hyderabad",
    "pesticides online guide and sales",
    "anti termite treatment",
    "odourless cockroach gel",
    "bed bugs treatment",
    "mosquito control",
  ],
});

const INDUSTRIES = [
  { icon: HomeIcon, label: "Flats & Independent Houses" },
  { icon: Building2, label: "Offices & Tech Campuses" },
  { icon: Utensils, label: "Restaurants & Cloud Kitchens" },
  { icon: Hotel, label: "Hotels, Hostels & Resorts" },
  { icon: Hospital, label: "Hospitals & Diagnostic Clinics" },
  { icon: School, label: "Schools & Universities" },
  { icon: Warehouse, label: "Warehouses & Cold Storage" },
  { icon: Store, label: "Retail Stores & Supermarkets" },
  { icon: FlaskConical, label: "Pesticide Buyers & Builders" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={getFaqSchema(SITE_CONFIG.homeFaqs)} />

      {/* 1. HERO SECTION (Dark Evergreen #061f18 + Bottom Cushion for Overlapping Assure Card) */}
      <section className="relative bg-[#061f18] text-white overflow-hidden pt-8 pb-20 lg:pt-10 lg:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-tech.jpg"
            alt="Krupa Pest Management certified technician treating a modern kitchen safely"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061f18]/80 via-[#08281f]/45 to-[#08281f]/20" />
        </div>

        <div className="relative section-container grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] gap-10 lg:gap-12 items-start">
          {/* Left Copy */}
          <div className="space-y-5 pt-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-white">
              <span className="live-dot" aria-hidden="true" />
              <span>ISO 9001:2015 • APCA • BNI® • Since 2015</span>
            </div>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Pest Control &amp; Pesticide Supply{" "}
              <span className="text-[#e9ae22]">That Protects What Matters</span>
            </h1>

            <p className="text-base sm:text-[17px] text-white/80 leading-relaxed max-w-xl">
              <strong className="text-white">{SITE_CONFIG.legalName}</strong> delivers{" "}
              <strong className="text-white">{SITE_CONFIG.taglineHero}</strong> across homes,
              villas, restaurants, hospitals &amp; industries—uniting{" "}
              <strong className="text-white">Sales • Service</strong>.
            </p>

            {/* 4 Gold-Circle Check Bullets */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
              {[
                "Established since 2015",
                "Written service scope",
                "Product label-led precautions",
                "Verified pesticide supply",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14.5px] font-semibold">
                  <span className="w-[22px] h-[22px] rounded-full bg-[#e9ae22] text-[#061f18] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Social Proof Avatars */}
            <div className="flex items-center gap-3.5 pt-4 border-t border-white/15">
              <div className="flex items-center">
                {["KV", "RR", "MR", "SB"].map((initials, idx) => (
                  <span
                    key={initials}
                    className={`w-10 h-10 rounded-full border-2 border-[#08281f] flex items-center justify-center text-xs font-extrabold ${
                      idx === 0
                        ? "bg-white text-[#0b3b2d]"
                        : idx === 1
                        ? "bg-[#e9ae22] text-[#061f18] -ml-2.5"
                        : idx === 2
                        ? "bg-[#eef5f0] text-[#134a39] -ml-2.5"
                        : "bg-[#f6d27a] text-[#061f18] -ml-2.5"
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <b className="block text-[15px] text-white">
                  18,500+ Homes &amp; Businesses Protected
                </b>
                <small className="block text-[13px] text-white/65">
                  Led by Chairman {SITE_CONFIG.chairman} • {SITE_CONFIG.taglineScript}
                </small>
              </div>
            </div>
          </div>

          <HomeInquiryForm />
        </div>
      </section>

      {/* 2. SERVICE PROMISES */}
      <section id="promise" className="relative z-10 -mt-10 lg:-mt-12 pb-6 scroll-mt-24">
        <div className="section-container">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[24px] bg-[#dbe5df] shadow-[0_10px_30px_-12px_rgba(8,40,31,0.22)]">
            {[
              {
                icon: ShieldCheck,
                title: "Written Service Scope",
                sub: "Scope and charges are confirmed before work begins.",
              },
              {
                icon: Check,
                title: "Treatment Precautions",
                sub: "Application and re-entry follow the product label.",
              },
              {
                icon: FlaskConical,
                title: "Product Enquiries",
                sub: "Registration and approved use are checked by product.",
              },
              {
                icon: Award,
                title: "Written Scope",
                sub: "Service details are agreed before work begins.",
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 p-5 lg:p-6 bg-white"
                >
                  <span className="w-12 h-12 rounded-[12px] bg-[#fff4d6] text-[#a97a0c] flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </span>
                  <div>
                    <b className="block text-[17px] font-extrabold text-[#08281f] leading-tight">
                      {item.title}
                    </b>
                    <small className="block mt-1 text-[13.5px] text-[#56675f] leading-snug">
                      {item.sub}
                    </small>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. ABOUT SECTION (Exact Reference Shape: Offset Mint Backing + Floating Corner Badge) */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-[24px] bg-[#eef5f0] -z-10" />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#dbe5df]">
                <Image
                  src="/images/krupa-banner.jpg"
                  alt="Krupa Pest Management official banner — Chairman K. Veda, established 2015, ISO 9001:2015, APCA and BNI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-3.5 bottom-3.5 flex items-center gap-3 px-4 py-2.5 rounded-[14px] bg-[#08281f] text-white shadow-lg">
                <strong className="text-[28px] font-extrabold leading-none text-[#e9ae22] font-[Urbanist,sans-serif]">
                  EST.
                </strong>
                <span className="text-xs font-semibold leading-tight max-w-[7rem]">
                  Established 2015
                </span>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            <span className="eyebrow-bar">About Krupa Pest Management</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f]">
              {SITE_CONFIG.legalName} — {SITE_CONFIG.taglineMain}
            </h2>
            <p className="text-base text-[#11241d] leading-relaxed">
              Founded in 2015 under Chairman <strong>{SITE_CONFIG.chairman}</strong>, we combine
              certified residential &amp; commercial pest control <strong>Service</strong> and genuine{" "}
              <strong>Sales</strong> of public-health pesticides and equipment—delivering{" "}
              <em>&ldquo;{SITE_CONFIG.taglineHero}&rdquo;</em>.
            </p>

            {/* Reference Pill-Shaped Check Chips */}
            <ul className="flex flex-wrap gap-2 pt-1">
              {[
                "ISO 9001:2015 Certified",
                "IPM-Based Methods",
                "APCA Member (Estd. 2004)",
                "BNI® Trusted Partner",
                "Registered Trademark ®",
              ].map((tick) => (
                <li
                  key={tick}
                  className="inline-flex items-center gap-2 py-2 pl-2 pr-3.5 rounded-full bg-[#eef5f0] text-sm font-bold text-[#08281f]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#0b3b2d] text-[#e9ae22] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  {tick}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-3">
              <Link href="/about" className="btn-pill btn-pill-dark">
                Meet Chairman {SITE_CONFIG.chairman}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES GRID (Exact Reference Cards: 3-Column + Overlapping #0b3b2d Icon Badge) */}
      <section id="services" className="py-16 lg:py-24 bg-[#eef5f0] scroll-mt-24">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow-bar">Our Pest Control Services</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
                Targeted Elimination for Every Pest
              </h2>
            </div>
            <p className="text-[#56675f] text-base max-w-md">
              All 6 core banner pests plus Commercial AMCs and full-home microbial sanitization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PEST_SERVICES.slice(0, 6).map((service, i) => (
              <Reveal key={service.slug} delayMs={i * 50}>
                <div className="card-lift rounded-[24px] bg-white border border-[#dbe5df] overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[16/10] bg-[#eef5f0]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 px-3 py-1 rounded-full bg-[#e9ae22] text-[#061f18] text-xs font-extrabold">
                      {service.badge}
                    </span>
                    {/* Overlapping 56x56 Dark Evergreen Icon Box */}
                    <div className="absolute right-4 -bottom-6 w-14 h-14 rounded-[16px] bg-[#0b3b2d] text-[#e9ae22] flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(8,40,31,0.45)]">
                      <PestIcon iconKey={service.iconKey} className="w-8 h-8" />
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-6 pt-7">
                    <h3 className="text-xl font-extrabold text-[#08281f] pr-12">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#56675f] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <span className="text-sm font-extrabold text-[#0b3b2d]">
                        {service.startingPrice}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1b6a50]"
                      >
                        View Protocol
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Extra Commercial & Disinfection Pill Tags Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-9 text-sm font-bold text-[#08281f]">
            <span>Also available:</span>
            <Link
              href="/services/commercial-amc"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#dcebe2] text-[#134a39] hover:border-[#1b6a50]"
            >
              Commercial Pest Control &amp; FSSAI AMC
            </Link>
            <Link
              href="/services/general-disinfection"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#dcebe2] text-[#134a39] hover:border-[#1b6a50]"
            >
              General Pest &amp; ULV Sanitization
            </Link>
            <Link
              href="/services"
              className="px-3.5 py-1.5 rounded-full bg-[#0b3b2d] text-white hover:bg-[#134a39]"
            >
              View All 8 Services →
            </Link>
          </div>
        </div>
      </section>


      {/* 7. ANIMATED STATS */}
      <AnimatedStatsBar stats={SITE_CONFIG.stats} />

      {/* 8. PEST-FREE IN 3 SIMPLE STEPS (Exact Reference Cards with Giant Faded Numbers) */}
      <section id="how" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-bar justify-center">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
              Pest-free in 3 simple steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                icon: ClipboardCheck,
                title: "Send your enquiry",
                desc: "Share your location, property type and the service you need.",
              },
              {
                num: "02",
                icon: ClipboardCheck,
                title: "Inspection & fixed upfront quote",
                desc: "We inspect harbourages and confirm the exact price and chemical safety plan before starting.",
              },
              {
                num: "03",
                icon: ShieldCheck,
                title: "Certified treatment & warranty",
                desc: "Technicians follow the approved label and treatment scope agreed before work.",
              },
            ].map((step, i) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.num} delayMs={i * 70}>
                  <div className="relative p-7 rounded-[24px] bg-white border border-[#dbe5df] card-lift h-full">
                    <span className="absolute right-6 top-4 text-6xl font-extrabold text-[#dcebe2] leading-none font-[Urbanist,sans-serif] select-none">
                      {step.num}
                    </span>
                    <div className="relative w-14 h-14 rounded-[16px] bg-[#e9ae22] text-[#061f18] flex items-center justify-center">
                      <StepIcon className="w-6 h-6" />
                    </div>
                    <h3 className="relative mt-5 text-xl font-extrabold text-[#08281f]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#56675f] leading-relaxed">{step.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. SPOT ANY OF THESE AT HOME? (Mint Surface + Dashed Callout) */}
      <SpotSignsSection />

      {/* 10. INDUSTRIES & SECTORS SERVED (Mint Tiles Inverting to #0b3b2d on Hover) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="eyebrow-bar">Sales • Service</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
              Protecting Homes, Hospitality, Healthcare &amp; Industry
            </h2>
            <p className="mt-3 text-base text-[#56675f] leading-relaxed">
              From modular apartment kitchens to FSSAI-audited restaurants, pharma warehouses, and
              genuine pesticide buyers, our ISO 9001:2015 protocols adapt to every property.
            </p>
            <div className="mt-7 overflow-hidden rounded-[24px] border border-[#dbe5df]">
              <Image
                src="/images/service-commercial.jpg"
                alt="Commercial kitchen hygiene & pest control inspection by Krupa Pest Management"
                width={700}
                height={467}
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {INDUSTRIES.map((ind) => {
              const IndIcon = ind.icon;
              return (
                <li
                  key={ind.label}
                  className="group flex flex-col items-start gap-3 p-5 rounded-[16px] bg-[#eef5f0] text-[#08281f] hover:bg-[#0b3b2d] hover:text-white transition-colors duration-200 font-bold text-[15px] leading-snug"
                >
                  <span className="w-10 h-10 rounded-[12px] bg-white text-[#1b6a50] flex items-center justify-center">
                    <IndIcon className="w-5 h-5" />
                  </span>
                  <span>{ind.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 11. PESTICIDES HUB (Dark Evergreen Technical Catalog) */}
      <section className="py-16 lg:py-24 bg-[#08281f] text-white">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="eyebrow-bar eyebrow-bar--gold">
                Pesticides Sales &amp; Technical Hub
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Public-Health Pesticides, Bio-Pesticides &amp; Sprayers
              </h2>
              <p className="text-white/75 mt-2 text-base">
                Explore WHO, EPA &amp; CIB&amp;RC active molecules—Imidacloprid, Fipronil,
                Bifenthrin, Bromadiolone, Bti, Temephos, Azadirachtin—and calibrated fogging
                machines.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link href="/pesticides" className="btn-pill btn-pill-gold">
                All Pesticides <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PESTICIDE_CATEGORIES.map((cat, i) => (
              <Reveal key={cat.slug} delayMs={i * 50}>
                <Link
                  href={`/pesticides/${cat.slug}`}
                  className="group card-lift rounded-[24px] border border-white/15 bg-white/[0.05] p-6 hover:border-[#e9ae22] flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#e9ae22]">
                      {cat.categoryType}
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1.5 group-hover:text-[#e9ae22] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-white/75 mt-2 leading-relaxed">{cat.summary}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#f6d27a]">
                    <span>{cat.activeIngredients.length} Formulations &amp; Dosage</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Active Molecules & Industries Quick-Jump SEO Directory */}
          <div className="mt-10 rounded-[24px] border border-white/15 bg-white/[0.04] p-6 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#e9ae22]">
              Active Pesticide Molecules &amp; Global Formulations Index
            </p>
            <div className="flex flex-wrap gap-2">
              {PESTICIDE_MOLECULES.map((mol) => (
                <Link
                  key={mol.slug}
                  href={`/pesticides/molecule/${mol.slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#e9ae22] hover:text-[#061f18] text-xs font-bold text-white transition-colors"
                >
                  {mol.name}
                </Link>
              ))}
            </div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#f6d27a] pt-2">
              Commercial &amp; Property Sector Solutions
            </p>
            <div className="flex flex-wrap gap-2">
              {INDUSTRY_SECTORS.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="px-3.5 py-1.5 rounded-full border border-white/20 hover:border-[#e9ae22] text-xs font-semibold text-white/85 hover:text-[#e9ae22] transition-colors"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. REVIEWS CAROUSEL */}
      <ReviewsCarouselSection />

      {/* 13. SERVICE LOCATIONS & GLOBAL GUIDES */}
      <section id="locations" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="section-container space-y-14">
          {/* Locations Grid */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow-bar">Service &amp; Pesticide Locations</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
                  Tirupati HQ, Major Cities, Towns &amp; Villages
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 self-start">
                <Link href="/best-pesticides-in" className="btn-pill btn-pill-dark text-sm">
                  Best Pesticides by City <ArrowRight className="w-4 h-4 text-[#e9ae22]" />
                </Link>
                <Link href="/locations" className="btn-pill btn-pill-outline text-sm">
                  All {SERVICE_LOCATIONS.length} Hubs &amp; Villages
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SERVICE_LOCATIONS.slice(0, 3).map((loc, idx) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group card-lift rounded-[24px] border border-[#dbe5df] bg-white p-6 pt-0 overflow-hidden flex flex-col h-full"
                >
                  <div className="-mx-6 mb-4 aspect-[16/9] overflow-hidden bg-[#eef5f0]">
                    <Image
                      src={
                        idx === 0
                          ? "/images/service-termite.jpg"
                          : idx === 1
                          ? "/images/service-cockroach.jpg"
                          : "/images/service-mosquito.jpg"
                      }
                      alt={`Pest control service in ${loc.city}`}
                      width={600}
                      height={338}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className={`-mt-10 mb-3 w-12 h-12 rounded-[14px] flex items-center justify-center border-[3px] border-white relative ${
                      loc.isHeadquarters
                        ? "bg-[#0b3b2d] text-[#e9ae22]"
                        : "bg-[#eef5f0] text-[#1b6a50]"
                    }`}
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1b6a50]">
                    {loc.state} {loc.isHeadquarters ? "• Headquarters" : ""}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#08281f] mt-1">
                    Pest Control in {loc.city}
                  </h3>
                  <p className="text-sm text-[#56675f] mt-1.5 line-clamp-2">{loc.intro}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-bold text-[#1b6a50]">
                    Explore {loc.city} <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Mint City & Village Pills Bar */}
            <div className="mt-5 p-5 sm:px-6 rounded-[24px] bg-[#eef5f0] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#56675f]">
                  Featured Cities &amp; Towns
                </p>
                <Link
                  href="/best-pesticides-in"
                  className="text-xs font-extrabold text-[#1b6a50] hover:underline"
                >
                  Explore Best Pesticides in Every City &amp; Village →
                </Link>
              </div>
              <ul className="flex flex-wrap gap-2">
                {SERVICE_LOCATIONS.slice(0, 6).map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-bold transition-colors ${
                        loc.isHeadquarters
                          ? "bg-[#0b3b2d] border-[#0b3b2d] text-white"
                          : "bg-white border-[#dcebe2] text-[#0b3b2d] hover:border-[#1b6a50]"
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 ${
                          loc.isHeadquarters ? "text-[#e9ae22]" : "text-[#1b6a50]"
                        }`}
                      />
                      {loc.city}
                    </Link>
                  </li>
                ))}
              </ul>
              <details className="group rounded-xl border border-[#dbe5df] bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-extrabold text-[#1b6a50] marker:hidden">
                  <span className="group-open:hidden">
                    See all {SERVICE_LOCATIONS.length} locations by name
                  </span>
                  <span className="hidden group-open:inline">Hide location list</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="grid grid-cols-2 gap-2 border-t border-[#dbe5df] p-4 sm:grid-cols-3 lg:grid-cols-4">
                  {SERVICE_LOCATIONS.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="block rounded-lg px-2.5 py-2 text-sm font-semibold text-[#0b3b2d] hover:bg-[#eef5f0] hover:underline"
                      >
                        {loc.city}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>

          {/* Knowledge Center Guides */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <span className="eyebrow-bar">Global Knowledge Hub</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#08281f] mt-2">
                  Pesticide Science &amp; Pest Eradication Guides
                </h2>
              </div>
              <Link href="/guides" className="btn-pill btn-pill-outline text-sm self-start">
                All Guides <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SEO_GUIDES.slice(0, 4).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="card-lift rounded-[20px] border border-[#dbe5df] bg-white p-5 hover:border-[#1b6a50] flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#1b6a50]">
                      <BookOpen className="w-3.5 h-3.5" /> {guide.category}
                    </span>
                    <h3 className="text-base font-extrabold text-[#08281f] mt-2 leading-snug">
                      {guide.title}
                    </h3>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#1b6a50]">
                    {guide.readTime} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQS */}
      <section id="faq" className="py-16 lg:py-24 bg-[#eef5f0] scroll-mt-24">
        <div className="section-container max-w-4xl">
          <div className="text-center mb-10">
            <span className="eyebrow-bar justify-center">Frequently Asked Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
              Answers Before You Book
            </h2>
          </div>
          <FaqAccordion faqs={SITE_CONFIG.homeFaqs} />
        </div>
      </section>

    </>
  );
}
