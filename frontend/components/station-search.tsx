"use client";

import { useState } from "react";
import { Station } from "@/lib/types";
import { useTranslation } from "@/lib/i18n";
import RouteMap from "./route-map";

interface StationSearchProps {
  stations: Station[];
}

export default function StationSearch({ stations }: StationSearchProps) {
  const [query, setQuery] = useState("");
  const { t } = useTranslation();

  const filtered = query.trim()
    ? stations.filter((s) => {
        const q = query.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.name_lo.includes(query) ||
          (s.landmarks && s.landmarks.toLowerCase().includes(q))
        );
      })
    : stations;

  const firstTerminus = stations[0];
  const lastTerminus = stations[stations.length - 1];

  return (
    <div>
      {/* Search input */}
      <div className="sticky top-[53px] z-10 -mx-4 bg-background/95 px-4 pb-3 pt-1 backdrop-blur-md sm:top-[57px]">
        <div className="relative">
          <svg
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.stationsPage.searchPlaceholder}
            className="w-full rounded-full border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-brt-green focus:outline-none focus:ring-1 focus:ring-brt-green dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-500"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Quick-jump pills */}
      {!query && firstTerminus && lastTerminus && (
        <div className="mb-4 flex gap-2">
          <button
            onClick={() => document.getElementById(`station-${firstTerminus.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
            className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            {firstTerminus.name} ({t.stationsPage.north})
          </button>
          <button
            onClick={() => document.getElementById(`station-${lastTerminus.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
            className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            {lastTerminus.name} ({t.stationsPage.south})
          </button>
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-stone-500">{t.stationsPage.noMatch(query)}</p>
      ) : (
        <RouteMap stations={filtered} />
      )}
    </div>
  );
}
