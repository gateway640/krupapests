"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, FlaskConical, Package } from "lucide-react";
import type { PesticideCategory } from "@/data/pesticides";
import type { PesticideMolecule, PesticideScale } from "@/data/molecules";

const SCALE_FILTERS: ("All" | PesticideScale)[] = [
  "All",
  "Small Pack / Home Use",
  "Dual Home & Commercial",
  "Commercial / Wholesale",
  "Application Hardware",
];

export function PesticideSearchGrid({
  categories,
  molecules,
}: {
  categories: PesticideCategory[];
  molecules: PesticideMolecule[];
}) {
  const [query, setQuery] = useState("");
  const [scaleFilter, setScaleFilter] = useState<"All" | PesticideScale>("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");
    if (initialQ) setQuery(initialQ);
  }, []);

  const q = query.trim().toLowerCase();

  const filteredCategories = categories.filter((cat) => {
    if (!q) return true;
    const haystack = [
      cat.name,
      cat.categoryType,
      cat.summary,
      ...cat.keywords,
      ...cat.activeIngredients.map((a) => `${a.name} ${a.targetPests} ${a.modeOfAction}`),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  const filteredMolecules = molecules.filter((mol) => {
    const scaleOk = scaleFilter === "All" || mol.scale === scaleFilter;
    if (!scaleOk) return false;
    if (!q) return true;
    const haystack = [
      mol.name,
      mol.chemicalClass,
      mol.pesticideType,
      mol.commonFormulations,
      mol.overview,
      ...mol.targetPests,
      ...mol.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  return (
    <div className="space-y-10">
      {/* Interactive Search Box */}
      <div className="space-y-4">
        <div className="max-w-2xl">
          <label htmlFor="pesticide-search" className="sr-only">
            Search pesticides, active molecules, chemicals, or target pests
          </label>
          <div className="relative">
            <Search className="w-5 h-5 text-[#56675f] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="pesticide-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chemical, pack or pest (e.g. Fipronil, Imidacloprid, Boric Acid, Neem, Spinosad, Fogger)..."
              className="w-full rounded-xl border border-[#dbe5df] bg-white pl-11 pr-4 py-3 text-sm text-[#08281f] shadow-xs focus:border-[#1b6a50] focus:outline-none"
            />
          </div>
        </div>

        {/* Scale Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {SCALE_FILTERS.map((scale) => (
            <button
              key={scale}
              type="button"
              onClick={() => setScaleFilter(scale)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-colors cursor-pointer ${
                scaleFilter === scale
                  ? "bg-[#0b3b2d] border-[#0b3b2d] text-white"
                  : "bg-white border-[#dbe5df] text-[#08281f] hover:border-[#1b6a50]"
              }`}
            >
              {scale === "All" ? `All Formulations (${molecules.length})` : scale}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards (when no restrictive scale filter or matching query) */}
      {filteredCategories.length > 0 && scaleFilter === "All" && (
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-[#08281f]">
            Product Categories ({filteredCategories.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/pesticides/${cat.slug}`}
                className="group card-lift rounded-[24px] border border-[#dbe5df] bg-white p-6 flex flex-col justify-between hover:border-[#1b6a50]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#eef5f0] px-2.5 py-0.5 text-[11px] font-bold text-[#0b3b2d]">
                      <FlaskConical className="w-3 h-3 text-[#1b6a50]" /> {cat.categoryType}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#08281f] group-hover:text-[#1b6a50]">
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#56675f] mt-2 leading-relaxed">
                    {cat.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.activeIngredients.map((ai) => (
                      <span
                        key={ai.name}
                        className="rounded-md bg-[#eef5f0] px-2 py-1 text-[11px] font-semibold text-[#0b3b2d]"
                      >
                        {ai.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#dbe5df] flex items-center justify-between text-xs font-extrabold text-[#1b6a50]">
                  <span>View Formulations, Dosage &amp; Order</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Individual Active Ingredients, Small Packs & Hardware */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-[#08281f]">
              Active Ingredients, Small Chemical Packs &amp; Commercial Hardware ({filteredMolecules.length})
            </h2>
            <p className="text-sm text-[#56675f]">
              Click any pesticide molecule, bio-agent or machine for technical specs, dilution ratios &amp; safety sheets:
            </p>
          </div>
        </div>

        {filteredMolecules.length === 0 ? (
          <div className="rounded-2xl border border-[#dbe5df] bg-white p-8 text-center">
            <p className="text-sm font-bold text-[#08281f]">
              No matching molecule or product found for &ldquo;{query}&rdquo;.
            </p>
            <p className="text-xs text-[#56675f] mt-1">
              Call us at 08639888638 or ask on WhatsApp for any specialized chemical, botanical, or equipment order.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMolecules.map((mol) => (
              <Link
                key={mol.slug}
                href={`/pesticides/molecule/${mol.slug}`}
                className="group card-lift rounded-[20px] border border-[#dbe5df] bg-white p-5 hover:border-[#1b6a50] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-extrabold uppercase text-[#1b6a50] line-clamp-1">
                      {mol.pesticideType}
                    </span>
                    {mol.scale && (
                      <span className="inline-flex items-center gap-1 shrink-0 rounded-full bg-[#eef5f0] px-2 py-0.5 text-[10px] font-bold text-[#0b3b2d]">
                        <Package className="w-2.5 h-2.5 text-[#e9ae22]" /> {mol.scale}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-[#08281f] mt-1 group-hover:text-[#1b6a50]">
                    {mol.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#1b6a50] mt-1 line-clamp-1">
                    {mol.commonFormulations}
                  </p>
                  <p className="text-xs text-[#56675f] mt-1.5 line-clamp-2">{mol.overview}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#08281f] group-hover:text-[#1b6a50]">
                  Dosage, Safety &amp; Supply <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
