"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PestIcon } from "@/components/PestIcon";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import type { PestIconKey } from "@/data/services";

export function selectProblemAndScroll(problemKeyword: string) {
  window.dispatchEvent(new CustomEvent("krupa:select-problem", { detail: problemKeyword }));
  const el = document.getElementById("quote-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

const PRICE_TABS = {
  residential: [
    {
      title: "Cockroach Control",
      subtitle: "Odourless kitchen gel + drain barrier",
      price: "₹799",
      unit: "starting (1BHK)",
      popular: true,
      points: [
        "100% odourless gel — no utensil emptying",
        "Same-day kitchen & dining room use",
        "Targets German & American roaches",
      ],
      problemKey: "Cockroach",
      href: "/services/cockroach-control",
    },
    {
      title: "Termite Control",
      subtitle: "Drill-fill-seal & pre-construction barrier",
      price: "₹1,499",
      unit: "starting / inspection",
      popular: false,
      points: [
        "Non-repellent Imidacloprid / Fipronil",
        "IS 6313 compliant soil & skirting injection",
        "5 to 10-year written service warranty",
      ],
      problemKey: "Termite",
      href: "/services/termite-control",
    },
    {
      title: "Bed Bug Treatment",
      subtitle: "2-stage egg & adult eradication",
      price: "₹1,299",
      unit: "starting (1 Room)",
      popular: false,
      points: [
        "Stage 1 deep seam spray + Stage 2 Day-14 follow-up",
        "Non-staining emulsion for mattresses & cots",
        "Eliminates adults & newly hatched nymphs",
      ],
      problemKey: "Bed Bugs",
      href: "/services/bed-bugs-treatment",
    },
    {
      title: "Rodent, Fly & Mosquito",
      subtitle: "Bait stations, UV traps & Cold ULV fogging",
      price: "₹999",
      unit: "starting",
      popular: false,
      points: [
        "Locked tamper-proof perimeter bait stations",
        "Bti / Temephos drain larviciding + ULV mist",
        "Ant, silverfish & sanitization add-ons",
      ],
      problemKey: "Mosquito",
      href: "/services/mosquito-control",
    },
  ],
  commercial: [
    {
      title: "Restaurant & Kitchen AMC",
      subtitle: "FSSAI & HACCP audit-ready protection",
      price: "Free Audit",
      unit: "Monthly / Bi-weekly",
      popular: true,
      points: [
        "Odourless gel + UV-A glue-board fly traps",
        "Numbered tamper-proof rodent maps",
        "Complete chemical MSDS & audit log folder",
      ],
      problemKey: "FSSAI",
      href: "/services/commercial-amc",
    },
    {
      title: "Hospitals, Clinics & Schools",
      subtitle: "Low-toxicity IPM & microbial sanitization",
      price: "Free Audit",
      unit: "Custom SLA",
      popular: false,
      points: [
        "Zero-odour daytime or after-hours service",
        "Cold ULV indoor mosquito & microbe shield",
        "NIPHM-aligned trained technician team",
      ],
      problemKey: "Commercial AMC",
      href: "/services/commercial-amc",
    },
    {
      title: "Warehouses & Pre-Construction",
      subtitle: "IS 6313 soil barrier & godown proofing",
      price: "Free Site Visit",
      unit: "Quotes > ₹10,000",
      popular: false,
      points: [
        "Pre-construction foundation trench drenching",
        "Bandicoot & stored-grain pest exclusion",
        "Up to 10-year structural anti-termite warranty",
      ],
      problemKey: "Termite",
      href: "/services/termite-control",
    },
    {
      title: "Apartments & Gated Communities",
      subtitle: "Full society mosquito, drain & common-area AMC",
      price: "Custom Plan",
      unit: "Monthly Society Care",
      popular: false,
      points: [
        "Dusk thermal/ULV fogging + Bti larviciding",
        "Basement rodent & lift-shaft cockroach shield",
        "Resident discount rates for individual flats",
      ],
      problemKey: "Mosquito",
      href: "/services/mosquito-control",
    },
  ],
  sales: [
    {
      title: "Termiticides & Gels (Sales)",
      subtitle: "Genuine CIB&RC sealed formulations",
      price: "Retail & Bulk",
      unit: "Pan-India Supply",
      popular: true,
      points: [
        "Imidacloprid 30.5% SC, Fipronil & Bifenthrin",
        "Fipronil 0.05% & Imidacloprid 2.15% cockroach gels",
        "Full dilution chart & safety guidance included",
      ],
      problemKey: "Buy Pesticides",
      href: "/pesticides/termiticides",
    },
    {
      title: "Larvicides & Bio-Pesticides",
      subtitle: "WHO-aligned vector & eco solutions",
      price: "Retail & Bulk",
      unit: "Ready Stock",
      popular: false,
      points: [
        "Bti bio-larvicide & Temephos 50% EC",
        "Cyphenothrin / Deltamethrin ULV fogging liquids",
        "Azadirachtin (Neem) & Diatomaceous Earth",
      ],
      problemKey: "Buy Pesticides",
      href: "/pesticides/mosquito-larvicides-adulticides",
    },
    {
      title: "Sprayers & ULV / Thermal Foggers",
      subtitle: "Calibrated hardware for PCOs & societies",
      price: "Wholesale",
      unit: "With Demo",
      popular: false,
      points: [
        "Stainless-steel Viton-seal compression sprayers",
        "Electric Cold ULV foggers (10–30 micron)",
        "Pulse-jet outdoor thermal foggers & PPE kits",
      ],
      problemKey: "Buy Pesticides",
      href: "/pesticides/sprayers-fogging-equipment",
    },
    {
      title: "NIPHM-Aligned IPM Training",
      subtitle: "Hands-on technical & PCO operator courses",
      price: "Next Batch",
      unit: "Tirupati & On-Site",
      popular: false,
      points: [
        "Pest identification & termite engineering",
        "Accurate ppm dilution & sprayer calibration",
        "Corporate housekeeping & facility workshops",
      ],
      problemKey: "IPM Training",
      href: "/training",
    },
  ],
};

export function InteractivePricingSection() {
  const [tab, setTab] = useState<"residential" | "commercial" | "sales">("residential");
  const cards = PRICE_TABS[tab];

  return (
    <section id="pricing" className="py-14 lg:py-20 bg-white scroll-mt-24">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow-bar">Transparent Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
              Pest Control, Pesticides &amp; Training Plans
            </h2>
            <p className="text-[#56675f] mt-2 text-base max-w-2xl">
              Clear starting benchmarks before we inspect. Exact fixed price confirmed in writing
              prior to starting any work.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#eef5f0] border border-[#dcebe2] self-start">
            {(
              [
                { id: "residential", label: "Residential" },
                { id: "commercial", label: "Commercial AMC" },
                { id: "sales", label: "Pesticides & Training" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tab === t.id
                    ? "bg-[#0b3b2d] text-white shadow-xs"
                    : "text-[#56675f] hover:text-[#08281f]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, i) => (
            <Reveal key={`${tab}-${card.title}`} delayMs={i * 55}>
              <div
                className={`card-lift h-full rounded-[24px] p-6 flex flex-col justify-between bg-white ${
                  card.popular
                    ? "border-2 border-[#e9ae22] shadow-[0_10px_30px_-12px_rgba(8,40,31,0.16)]"
                    : "border border-[#dbe5df]"
                }`}
              >
                <div>
                  {card.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e9ae22] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-[#061f18] mb-3">
                      <Sparkles className="w-3 h-3" /> Popular
                    </span>
                  )}
                  <h3 className="text-lg font-extrabold text-[#08281f]">{card.title}</h3>
                  <p className="text-xs text-[#56675f] mt-0.5">{card.subtitle}</p>

                  <div className="mt-4 pb-4 border-b border-[#dbe5df]">
                    <span className="text-3xl font-extrabold text-[#0b3b2d] font-[Urbanist,sans-serif]">
                      {card.price}
                    </span>
                    <span className="block text-[11px] font-semibold text-[#56675f] mt-0.5">
                      {card.unit}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-[13px] text-[#11241d]">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1b6a50] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    type="button"
                    onClick={() => selectProblemAndScroll(card.problemKey)}
                    className={`btn-pill w-full py-2.5 px-4 text-xs sm:text-sm ${
                      card.popular ? "btn-pill-gold" : "btn-pill-dark"
                    }`}
                  >
                    Get Exact Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href={card.href}
                    className="block text-center text-xs font-bold text-[#1b6a50] hover:underline py-1"
                  >
                    View Full Details →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const DIAGNOSTIC_SIGNS: {
  iconKey: PestIconKey;
  sign: string;
  desc: string;
  problemKey: string;
}[] = [
  {
    iconKey: "termite",
    sign: "Mud tubes on walls or skirting",
    desc: "Pencil-thin brown earthen trails near plinths or door frames mean subterranean termites are active.",
    problemKey: "Termite",
  },
  {
    iconKey: "termite",
    sign: "Hollow-sounding wooden frames",
    desc: "Timber that sounds papery when tapped or blisters paint requires immediate non-repellent barrier injection.",
    problemKey: "Termite",
  },
  {
    iconKey: "cockroach",
    sign: "Tiny droppings inside cabinets",
    desc: "Pepper-like specks near hinges or appliance motors signal hidden German cockroach nests.",
    problemKey: "Cockroach",
  },
  {
    iconKey: "bed-bugs",
    sign: "Itchy line bites after sleep",
    desc: "Waking with clustered bites or tiny rust marks on bedsheets calls for our 2-stage mattress & cot treatment.",
    problemKey: "Bed Bugs",
  },
  {
    iconKey: "rodent",
    sign: "Gnawed wires or food packets",
    desc: "Shredded cardboard, spindle droppings, or ceiling noises point to rats requiring locked baiting & proofing.",
    problemKey: "Rodent",
  },
  {
    iconKey: "mosquito",
    sign: "Swarms at dusk & larvae in water",
    desc: "Standing AC tray or sump water breeds dengue mosquitoes within 7 days—larviciding + Cold ULV stops it.",
    problemKey: "Mosquito",
  },
];

export function SpotSignsSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#eef5f0]">
      <div className="section-container">
        <div className="max-w-2xl mb-10">
          <span className="eyebrow-bar">Spot the Warning Signs</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
            Spot any of these at home or work?
          </h2>
          <p className="text-[#56675f] mt-3 text-base">
            Catching infestations early saves wooden interiors and lowers treatment cost. Click any
            sign below to book an inspection for that exact issue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIAGNOSTIC_SIGNS.map((item, i) => (
            <Reveal key={item.sign} delayMs={i * 50}>
              <button
                type="button"
                onClick={() => selectProblemAndScroll(item.problemKey)}
                className="group card-lift w-full h-full text-left flex gap-4 p-5 rounded-[16px] bg-white border border-[#dcebe2] hover:border-[#1b6a50] cursor-pointer"
              >
                <div className="w-[58px] h-[58px] rounded-[14px] bg-[#eef5f0] text-[#134a39] group-hover:bg-[#0b3b2d] group-hover:text-[#e9ae22] flex items-center justify-center shrink-0 transition-colors">
                  <PestIcon iconKey={item.iconKey} className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-[17px] font-extrabold text-[#08281f] group-hover:text-[#1b6a50]">
                    {item.sign}
                  </h3>
                  <p className="text-[14px] text-[#56675f] mt-1 leading-snug">{item.desc}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Reference-Style Dashed Border Callout Box */}
        <div className="mt-8 p-6 sm:px-8 rounded-[24px] bg-white border border-dashed border-[#1b6a50] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#56675f]">
            <b className="text-[#08281f]">Not sure which pest or pesticide you need?</b> Send a quick
            photo on WhatsApp or call <b className="text-[#08281f]">{SITE_CONFIG.phoneDisplay}</b>{" "}
            for instant guidance.
          </p>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={buildWhatsAppUrl("Hello Krupa Pest Management, I want to share a photo of a pest sign.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-wa text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Send Photo on WhatsApp
            </a>
            <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-outline text-sm">
              <Phone className="w-4 h-4" /> Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsCarouselSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 400, behavior: "smooth" });
  };

  return (
    <section className="py-16 lg:py-24 bg-[#eef5f0]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow-bar">Client Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08281f] mt-2">
              Trusted by 18,500+ Homes &amp; Businesses
            </h2>
          </div>

          {/* Reference Round Prev/Next Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous review"
              className="w-12 h-12 rounded-full bg-white border border-[#dbe5df] text-[#0b3b2d] hover:bg-[#0b3b2d] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next review"
              className="w-12 h-12 rounded-full bg-white border border-[#dbe5df] text-[#0b3b2d] hover:bg-[#0b3b2d] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid grid-flow-col auto-cols-[86%] md:auto-cols-[calc((100%-2.5rem)/3)] gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {SITE_CONFIG.testimonials.map((t) => {
            const initials = t.name
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();
            return (
              <div
                key={t.name}
                className="snap-start flex flex-col p-6 rounded-[24px] bg-white border border-[#dcebe2]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex gap-0.5 text-[#e9ae22]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#eef5f0] text-[11px] font-bold text-[#134a39]">
                    {t.service}
                  </span>
                </div>

                <blockquote className="mt-4 text-[15px] leading-relaxed text-[#11241d]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 mt-auto pt-5">
                  <div className="w-[42px] h-[42px] rounded-full bg-[#0b3b2d] text-[#e9ae22] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div>
                    <b className="block text-sm font-bold text-[#08281f]">{t.name}</b>
                    <small className="block text-xs text-[#56675f]">{t.role}</small>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AnimatedStatItem({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const numMatch = value.replace(/,/g, "").match(/^(\d+)(.*)$/);
    if (!numMatch) return;

    const target = parseInt(numMatch[1], 10);
    const suffix = numMatch[2] || "";

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const duration = 850;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(target * eased);
          setDisplay(`${current.toLocaleString("en-IN")}${suffix}`);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center lg:text-left">
      <p className="text-3xl sm:text-4xl font-extrabold text-[#e9ae22] font-[Urbanist,sans-serif]">
        {display}
      </p>
      <p className="text-sm font-bold text-white mt-0.5">{label}</p>
      <p className="text-xs text-white/70">{detail}</p>
    </div>
  );
}

export function AnimatedStatsBar({
  stats,
}: {
  stats: readonly { label: string; value: string; detail: string }[];
}) {
  return (
    <section className="bg-[#08281f] text-white py-9 border-y border-white/10">
      <div className="section-container grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <AnimatedStatItem key={s.label} value={s.value} label={s.label} detail={s.detail} />
        ))}
      </div>
    </section>
  );
}
