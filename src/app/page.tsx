import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Home as HomeIcon,
  Hospital,
  Hotel,
  MapPin,
  MessageCircle,
  Phone,
  School,
  ShieldCheck,
  Store,
  Utensils,
  Warehouse,
} from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { PestIcon } from "@/components/PestIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import {
  AnimatedStatsBar,
  InteractivePricingSection,
  ReviewsCarouselSection,
  SpotSignsSection,
} from "@/components/HomeInteractiveBlocks";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { PEST_SERVICES } from "@/data/services";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { PESTICIDE_MOLECULES } from "@/data/molecules";
import { INDUSTRY_SECTORS } from "@/data/industries";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { SEO_GUIDES } from "@/data/guides";
import { buildMetadata, getFaqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Krupa Pest Management | Pest Control Services, Pesticides Sales & Training Since 2015",
  description:
    "Your Trusted Partner for Pest Control. ISO 9001:2015 certified termite, cockroach, rodent, bed bug, house fly & mosquito services, genuine pesticides sales & NIPHM-aligned training. Price fixed first. Call 08639888638.",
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
    "pest control training India",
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
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061f18] via-[#08281f]/90 to-[#08281f]/70" />
        </div>

        <div className="relative section-container grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] gap-10 lg:gap-12 items-start">
          {/* Left Copy */}
          <div className="space-y-5 pt-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-white">
              <span className="live-dot" aria-hidden="true" />
              <span>ISO 9001:2015 • NIPHM • APCA • BNI® • Since 2015</span>
            </div>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Pest Control, Pesticides &amp; Training{" "}
              <span className="text-[#e9ae22]">That Protects What Matters</span>
            </h1>

            <p className="text-base sm:text-[17px] text-white/80 leading-relaxed max-w-xl">
              <strong className="text-white">{SITE_CONFIG.legalName}</strong> delivers{" "}
              <strong className="text-white">{SITE_CONFIG.taglineHero}</strong> across homes,
              villas, restaurants, hospitals &amp; industries—uniting{" "}
              <strong className="text-white">Sales • Service • Training</strong>.
            </p>

            {/* 4 Gold-Circle Check Bullets */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
              {[
                "11+ years experience (Since 2015)",
                "Price confirmed before work starts",
                "Odourless gel — same-day kitchen use",
                "Genuine WHO / CIB&RC pesticides",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14.5px] font-semibold">
                  <span className="w-[22px] h-[22px] rounded-full bg-[#e9ae22] text-[#061f18] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold px-6 py-3.5">
                <Phone className="w-4 h-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-wa px-6 py-3.5"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>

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

          {/* Right Floating White Quote Form */}
          <QuoteForm />
        </div>
      </section>

      {/* 2. FLOATING OVERLAPPING ASSURE CARD (Exact Reference Shape: 1px #dbe5df Hairline Grid) */}
      <section className="relative z-10 -mt-10 lg:-mt-12 pb-6">
        <div className="section-container">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[24px] bg-[#dbe5df] shadow-[0_10px_30px_-12px_rgba(8,40,31,0.22)]">
            {[
              {
                icon: ShieldCheck,
                title: "Price Fixed First",
                sub: "Exact quote confirmed before work begins.",
              },
              {
                icon: Check,
                title: "Odourless Kitchen Gel",
                sub: "Zero smell — use your kitchen the same day.",
              },
              {
                icon: FlaskConical,
                title: "Genuine Pesticides",
                sub: "CIB&RC & WHO-aligned supplies & foggers.",
              },
              {
                icon: Award,
                title: "ISO 9001:2015 & NIPHM",
                sub: "APCA & BNI accredited team since 2015.",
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
                  alt="Krupa Pest Management Official Banner — Chairman K. Veda, Since 2015, ISO 9001:2015, NIPHM, APCA, BNI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-3.5 bottom-3.5 flex items-center gap-3 px-4 py-2.5 rounded-[14px] bg-[#08281f] text-white shadow-lg">
                <strong className="text-[28px] font-extrabold leading-none text-[#e9ae22] font-[Urbanist,sans-serif]">
                  11+
                </strong>
                <span className="text-xs font-semibold leading-tight max-w-[7rem]">
                  Years Trusted Since 2015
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
              certified residential &amp; commercial pest control <strong>Service</strong>, genuine{" "}
              <strong>Sales</strong> of public-health pesticides and equipment, and{" "}
              <strong>NIPHM-aligned Training</strong>—delivering{" "}
              <em>&ldquo;{SITE_CONFIG.taglineHero}&rdquo;</em>.
            </p>

            {/* Reference Pill-Shaped Check Chips */}
            <ul className="flex flex-wrap gap-2 pt-1">
              {[
                "ISO 9001:2015 Certified",
                "NIPHM Aligned",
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
              <Link href="/training" className="btn-pill btn-pill-outline">
                Explore Training Division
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

      {/* 5. DARK EVERGREEN "KNOW THE PRICE BEFORE WE START" BAND WITH GLASS TILES */}
      <section id="promise" className="relative overflow-hidden py-16 lg:py-24 bg-[#08281f] text-white/85 scroll-mt-24">
        <div
          className="pointer-events-none absolute -right-44 -top-44 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(233,174,34,0.2), transparent 65%)",
          }}
        />
        <div className="relative section-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="eyebrow-bar eyebrow-bar--gold">Price Fixed First</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Know the exact price before we start.
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Every customer gets a transparent written quote based on square footage and pest
              severity before any work begins. Site inspections are free for quotes above ₹10,000,
              pre-construction sites, and commercial AMCs.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold">
                <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/pricing"
                className="btn-pill border-white/30 text-white hover:bg-white hover:text-[#061f18]"
              >
                Full Pricing Guide
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { small: "Cockroach Gel", price: "₹799", note: "Odourless kitchen treatment" },
              { small: "Bed Bugs (2-Stage)", price: "₹1,299", note: "Egg & adult guarantee" },
              { small: "Anti-Termite", price: "₹1,499", note: "Up to 10-year warranty" },
              { small: "Commercial AMC", price: "Free Audit", note: "FSSAI & ISO logs" },
            ].map((tile) => (
              <div
                key={tile.small}
                className="flex flex-col gap-1 p-5 rounded-[16px] bg-white/[0.06] border border-white/[0.12]"
              >
                <small className="text-xs font-semibold text-white/65">{tile.small}</small>
                <strong className="text-3xl sm:text-4xl font-extrabold text-[#e9ae22] font-[Urbanist,sans-serif]">
                  {tile.price}
                </strong>
                <span className="text-sm text-white/85">{tile.note}</span>
              </div>
            ))}
            <div className="flex items-center gap-2.5 p-3.5 rounded-[12px] bg-white/[0.04] text-sm font-semibold text-white">
              <Check className="w-4 h-4 text-[#e9ae22] stroke-[3] shrink-0" />
              Zero hidden post-work charges
            </div>
            <div className="flex items-center gap-2.5 p-3.5 rounded-[12px] bg-white/[0.04] text-sm font-semibold text-white">
              <Check className="w-4 h-4 text-[#e9ae22] stroke-[3] shrink-0" />
              Same-day Tirupati &amp; multi-city slots
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE PRICING EXPLORER */}
      <InteractivePricingSection />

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
                icon: Phone,
                title: "Call, WhatsApp or book online",
                desc: "Tell us your pest issue, pesticide order, or training need via our 60-second form or 08639888638.",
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
                desc: "NIPHM-aligned technicians deploy odourless gels or non-repellent barriers with written warranty.",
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
            <span className="eyebrow-bar">Sales • Service • Training</span>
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

      {/* 11. PESTICIDES & TRAINING HUB (Dark Evergreen Technical Catalog) */}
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
              <Link
                href="/training"
                className="btn-pill border-white/30 text-white hover:bg-white hover:text-[#061f18]"
              >
                <GraduationCap className="w-4 h-4" /> IPM Training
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
                  Active Cities, Towns &amp; Mandals ({SERVICE_LOCATIONS.length} Hubs Covered)
                </p>
                <Link
                  href="/best-pesticides-in"
                  className="text-xs font-extrabold text-[#1b6a50] hover:underline"
                >
                  Explore Best Pesticides in Every City &amp; Village →
                </Link>
              </div>
              <ul className="flex flex-wrap gap-2">
                {SERVICE_LOCATIONS.slice(0, 18).map((loc) => (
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
                <li>
                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#1b6a50] bg-[#1b6a50] text-white text-sm font-bold hover:bg-[#0b3b2d] transition-colors"
                  >
                    +{SERVICE_LOCATIONS.length - 18} More Towns &amp; Villages →
                  </Link>
                </li>
              </ul>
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

      {/* 15. FINAL CALL-TO-ACTION BAND WITH REFERENCE-STYLE PHONE BOX */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-[#08281f] text-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          <div>
            <span className="eyebrow-bar eyebrow-bar--gold">Protecting What Matters</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Ready for Pest-Free Living? Get Your Fixed Quote Now.
            </h2>
            <p className="mt-3 text-base text-white/80 max-w-xl">
              Speak directly with our Tirupati HQ desk for same-day service, genuine pesticide
              supply, or NIPHM-aligned training batches.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-wa"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Quote
              </a>
              <Link href="/#quote-form" className="btn-pill btn-pill-gold">
                Book Online in 60s
              </Link>
            </div>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center gap-4 p-6 rounded-[24px] bg-[#e9ae22] text-[#061f18] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.45)] hover:scale-[1.02] transition-transform"
          >
            <span className="w-14 h-14 rounded-full bg-[#061f18] text-[#e9ae22] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </span>
            <div>
              <small className="block text-xs font-bold uppercase tracking-wider">
                Direct Dispatch Line (7 AM – 10 PM)
              </small>
              <strong className="block text-2xl sm:text-3xl font-extrabold font-[Urbanist,sans-serif]">
                {SITE_CONFIG.phoneDisplay}
              </strong>
              <span className="text-xs font-bold">{SITE_CONFIG.email}</span>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
