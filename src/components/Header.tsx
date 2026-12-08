"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MapPin, Menu, Phone, Search, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICE_LOCATIONS } from "@/data/locations";

const NAV_LINKS = [
  { href: "/#pricing", label: "Pricing" },
  { href: "/#how", label: "How it works" },
  { href: "/#promise", label: "Our promise" },
  { href: "/#locations", label: "Locations" },
  { href: "/#faq", label: "FAQ" },
  { href: "/guides", label: "Blog" },
];

const SERVICE_LINKS = [
  { href: "/services/general-disinfection", label: "Home Pest Control" },
  { href: "/services/termite-control", label: "Termite Control" },
  { href: "/services/cockroach-control", label: "Cockroach Pest Control" },
  { href: "/services/bed-bugs-treatment", label: "Bed Bug Treatment" },
  { href: "/services/rodent-control", label: "Rat & Rodent Control" },
  { href: "/services/commercial-amc", label: "Commercial Pest Control & AMC" },
  { href: "/industries/builders-and-new-construction", label: "Anti-Termite for Construction" },
  { href: "/services/mosquito-control", label: "Mosquito Control" },
  { href: "/services/house-fly-control", label: "House Fly Control" },
  { href: "/services", label: "All services", allServices: true },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [locQuery, setLocQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const locRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (locRef.current && !locRef.current.contains(e.target as Node)) {
        setLocOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const filteredCities = SERVICE_LOCATIONS.filter((loc) =>
    [loc.city, loc.district, loc.state, ...loc.nearbyVillages]
      .join(" ")
      .toLowerCase()
      .includes(locQuery.toLowerCase())
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/96 backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? "border-b border-[#dbe5df] shadow-[0_6px_24px_-14px_rgba(8,40,31,0.35)]"
          : "border-b border-transparent"
      }`}
    >
      {/* Slim Topbar matching #061f18 */}
      <div className="hidden md:block bg-[#061f18] text-white/80 text-[13px]">
        <div className="section-container flex items-center justify-between gap-4 min-h-[40px]">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="live-dot" aria-hidden="true" />
            <span className="truncate font-medium">
              Technicians &amp; Pesticides ready today — Tirupati HQ &amp; Multi-City
            </span>
          </div>
          <span className="hidden lg:inline text-white/70 whitespace-nowrap">
            ISO 9001:2015 • NIPHM • APCA (Estd. 2004) • BNI®
          </span>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#f6d27a] hover:text-white shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main White Header Bar */}
      <div className="section-container flex items-center justify-between gap-3 h-[66px] lg:h-[78px]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/krupa-logo.png"
              alt="Krupa Pest Management — Sales, Service, Training"
              width={478}
              height={158}
              priority
              sizes="(max-width: 639px) 116px, (max-width: 1279px) 154px, 184px"
              className="h-auto w-[116px] sm:w-[154px] lg:w-[184px]"
            />
          </Link>

        </div>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main Navigation">
          <div className="relative" ref={servicesRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((open) => !open)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-[14px] font-semibold text-[#11241d] hover:text-[#1b6a50] hover:bg-[#eef5f0] whitespace-nowrap"
            >
              Services <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full mt-2 w-[300px] rounded-xl border border-[#dbe5df] bg-white p-2 shadow-[0_20px_40px_-16px_rgba(6,31,24,0.4)]">
                {SERVICE_LINKS.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setServicesOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#11241d] hover:bg-[#eef5f0] hover:text-[#1b6a50] ${
                      "allServices" in service && service.allServices
                        ? "mt-1 border-t border-[#dbe5df] pt-3 font-extrabold"
                        : ""
                    }`}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-2.5 py-2 rounded-lg text-[14px] font-semibold text-[#11241d] hover:text-[#1b6a50] hover:bg-[#eef5f0] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions matching reference call icon + pill CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full py-1 px-1.5 sm:pr-3 bg-[#e9ae22] sm:bg-transparent text-[#061f18] sm:text-[#0b3b2d] hover:bg-[#eef5f0] transition-colors"
            aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          >
            <span className="w-9 h-9 rounded-full bg-[#e9ae22] text-[#061f18] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <span className="hidden lg:flex flex-col leading-tight text-left">
              <small className="text-[10.5px] font-semibold text-[#56675f]">24×7 Desk</small>
              <b className="text-[14px] font-extrabold text-[#08281f]">
                {SITE_CONFIG.phoneDisplay}
              </b>
            </span>
          </a>

          <Link href="/#quote-form" className="header-quote-cta btn-pill btn-pill-dark text-sm">
            Get Quote
          </Link>

          {/* Location selector follows the quote action, as requested. */}
          <div className="relative hidden sm:block" ref={locRef}>
            <button
              type="button"
              onClick={() => setLocOpen((prev) => !prev)}
              aria-expanded={locOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 min-h-[42px] pl-1.5 pr-2.5 py-1 rounded-full border border-[#dcebe2] bg-white hover:border-[#1b6a50] text-xs font-bold text-[#08281f] transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[#eef5f0] text-[#1b6a50] flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span className="max-w-[72px] truncate">Tirupati HQ</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#56675f]" />
            </button>

            {locOpen && (
              <div className="absolute right-0 top-full mt-2 w-[320px] sm:w-[360px] rounded-2xl border border-[#dbe5df] bg-white p-3.5 shadow-[0_30px_60px_-20px_rgba(6,31,24,0.45)] z-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#56675f]">
                    Select Service City
                  </span>
                  <button
                    type="button"
                    onClick={() => setLocOpen(false)}
                    className="w-7 h-7 rounded-full bg-[#eef5f0] text-[#0b3b2d] flex items-center justify-center"
                    aria-label="Close city picker"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 px-3 h-10 rounded-xl border border-[#dcebe2] mb-2.5 focus-within:border-[#1b6a50]">
                  <Search className="w-4 h-4 text-[#56675f] shrink-0" />
                  <input
                    type="text"
                    value={locQuery}
                    onChange={(e) => setLocQuery(e.target.value)}
                    placeholder="Search Tirupati, Hyderabad, Vizag..."
                    className="w-full text-sm text-[#08281f] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-1.5 max-h-[240px] overflow-y-auto">
                  {filteredCities.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      onClick={() => setLocOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                        loc.isHeadquarters
                          ? "bg-[#0b3b2d] border-[#0b3b2d] text-white"
                          : "bg-white border-[#dbe5df] text-[#08281f] hover:bg-[#eef5f0] hover:border-[#1b6a50]"
                      }`}
                    >
                      <span className="truncate">{loc.city}</span>
                      {loc.isHeadquarters && <span className="text-[10px] text-[#e9ae22]">HQ</span>}
                    </Link>
                  ))}
                </div>
                <div className="mt-2.5 pt-2.5 border-t border-[#dbe5df] flex items-center justify-between text-[11px] font-extrabold">
                  <Link href="/locations" onClick={() => setLocOpen(false)} className="text-[#1b6a50] hover:underline">
                    All {SERVICE_LOCATIONS.length} Cities &amp; Villages →
                  </Link>
                  <Link href="/best-pesticides-in" onClick={() => setLocOpen(false)} className="text-[#08281f] hover:text-[#1b6a50]">
                    Best Pesticides Hub
                  </Link>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden w-10 h-10 rounded-xl border border-[#dbe5df] flex items-center justify-center text-[#08281f]"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#dbe5df] bg-white px-4 py-4 shadow-xl">
          <nav className="space-y-2 mb-4" aria-label="Mobile Navigation">
            <div className="rounded-xl border border-[#dbe5df] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((open) => !open)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between px-3 py-3 text-left text-sm font-bold text-[#11241d]"
              >
                Services <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#dbe5df] bg-[#f7faf8] p-2">
                  {SERVICE_LINKS.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                      className={`rounded-lg px-3 py-2.5 text-sm font-medium text-[#11241d] hover:bg-[#eef5f0] hover:text-[#1b6a50] ${
                        "allServices" in service && service.allServices ? "font-extrabold text-[#1b6a50]" : ""
                      }`}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl border border-[#dbe5df] px-3 py-3 text-sm font-semibold text-[#11241d] hover:bg-[#eef5f0] hover:text-[#0b3b2d]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2">
            <a href={SITE_CONFIG.phoneHref} className="btn-pill btn-pill-gold flex-1 text-sm">
              <Phone className="w-4 h-4" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/#quote-form"
              onClick={() => setMobileOpen(false)}
              className="btn-pill btn-pill-dark flex-1 text-sm"
            >
              Get Quote
            </Link>
          </div>
          <Link
            href="/locations"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#dbe5df] px-3 py-3 text-sm font-bold text-[#0b3b2d] hover:bg-[#eef5f0]"
          >
            <MapPin className="w-4 h-4" /> Choose a Service Location
          </Link>
        </div>
      )}
    </header>
  );
}
