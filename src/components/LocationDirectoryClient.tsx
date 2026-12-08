"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, FlaskConical, Search } from "lucide-react";
import type { RegionGroup, ServiceLocation } from "@/data/locations";

export function LocationDirectoryClient({
  locations,
  regionGroups,
}: {
  locations: ServiceLocation[];
  regionGroups: RegionGroup[];
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = q
    ? locations.filter((loc) =>
        [
          loc.city,
          loc.district,
          loc.state,
          loc.regionGroup,
          ...loc.localities,
          ...loc.nearbyVillages,
          ...loc.keywords,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : locations;

  return (
    <div className="space-y-8">
      <div className="max-w-xl">
        <label htmlFor="location-directory-search" className="sr-only">
          Search city, town, mandal, village or district
        </label>
        <div className="relative">
          <Search className="w-5 h-5 text-[#56675f] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="location-directory-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any city, town, mandal or village (e.g. Vizag, Vijayawada, Renigunta, Srikalahasti, Madanapalle, Guntur)..."
            className="w-full rounded-xl border border-[#dbe5df] bg-white pl-11 pr-4 py-3 text-sm text-[#08281f] shadow-xs focus:border-[#1b6a50] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] border border-[#dbe5df] bg-[#eef5f0] p-8 text-center space-y-2">
          <p className="text-sm font-extrabold text-[#08281f]">
            Looking for a specific small village or colony near &ldquo;{query}&rdquo;?
          </p>
          <p className="text-xs text-[#56675f]">
            Call 08639888638 — our Tirupati HQ and regional corridor teams service neighbouring villages and courier pesticides across Andhra Pradesh, Telangana &amp; India.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {regionGroups.map((group) => {
            const items = filtered.filter((l) => l.regionGroup === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dbe5df] pb-3">
                  <div>
                    <span className="eyebrow-bar" />
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#08281f]">{group}</h2>
                  </div>
                  <span className="text-xs font-bold text-[#1b6a50]">
                    {items.length} Towns &amp; Service Hubs
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((loc) => (
                    <div
                      key={loc.slug}
                      className="card-lift rounded-[24px] border border-[#dbe5df] bg-white p-6 flex flex-col justify-between hover:border-[#1b6a50]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-bold text-[#1b6a50] uppercase">
                            {loc.district} • {loc.state}
                          </span>
                          {loc.isHeadquarters ? (
                            <span className="rounded-full bg-[#e9ae22] px-2.5 py-0.5 text-[10px] font-extrabold text-[#061f18]">
                              HQ HUB
                            </span>
                          ) : (
                            <span className="rounded-full bg-[#eef5f0] px-2 py-0.5 text-[10px] font-bold text-[#0b3b2d]">
                              {loc.tier}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-extrabold text-[#08281f]">
                          Pest Control in {loc.city}
                        </h3>
                        <p className="text-xs font-semibold text-[#56675f] flex items-center gap-1 mt-1">
                          <Clock className="w-3.5 h-3.5 text-[#1b6a50]" /> {loc.responseTime}
                        </p>
                        <p className="text-xs text-[#56675f] mt-2.5 line-clamp-2">
                          Villages &amp; Wards: {loc.localities.slice(0, 2).join(", ")},{" "}
                          {loc.nearbyVillages.slice(0, 3).join(", ")}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#dbe5df] flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="inline-flex items-center gap-1 text-[#08281f] hover:text-[#1b6a50]"
                        >
                          Services in {loc.city} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/best-pesticides-in/${loc.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[#eef5f0] hover:bg-[#0b3b2d] hover:text-white px-2.5 py-1 text-[#0b3b2d] transition-colors"
                        >
                          <FlaskConical className="w-3 h-3 text-[#e9ae22]" /> Best Pesticides
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
