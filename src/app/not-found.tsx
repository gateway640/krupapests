import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export default function NotFound() {
  return (
    <section className="py-20 bg-white text-center">
      <div className="section-container max-w-xl space-y-5">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#0f6b33]">
          404 — Page Not Found
        </p>
        <h1 className="text-3xl font-extrabold text-slate-950">
          Let&apos;s Help You Find the Right Pest or Pesticide Solution
        </h1>
        <p className="text-sm text-slate-600">
          The page you requested may have moved. Browse our services, pesticides catalog, or call
          our dispatch line directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="rounded-xl bg-[#0f6b33] px-5 py-3 text-sm font-bold text-white"
          >
            Go to Home
          </Link>
          <Link
            href="/pesticides"
            className="rounded-xl bg-[#f5b800] px-5 py-3 text-sm font-extrabold text-slate-950"
          >
            Browse Pesticides
          </Link>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 px-4 py-3 text-sm font-bold text-[#094b23]"
          >
            <Phone className="w-4 h-4" /> {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
