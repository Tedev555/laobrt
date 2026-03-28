"use client";

import { useState } from "react";
import { Station } from "@/lib/types";
import { useTranslation } from "@/lib/i18n";

interface RouteMapProps {
  stations: Station[];
}

export default function RouteMap({ stations }: RouteMapProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { locale, t } = useTranslation();

  return (
    <div className="relative">
      {stations.map((station, index) => {
        const isFirst = index === 0;
        const isLast = index === stations.length - 1;
        const isTerminus = station.is_terminus;
        const isExpanded = expandedId === station.id;

        return (
          <div key={station.id} id={`station-${station.id}`} className="relative flex">
            {/* Timeline column */}
            <div className="flex flex-col items-center w-8 shrink-0">
              <div className={`w-0.5 flex-1 ${isFirst ? "bg-transparent" : "bg-brt-green"}`} />
              <div className={`shrink-0 rounded-full border-2 border-brt-green ${
                isTerminus
                  ? "h-4 w-4 bg-brt-green"
                  : "h-2.5 w-2.5 bg-white dark:bg-stone-950"
              }`} />
              <div className={`w-0.5 flex-1 ${isLast ? "bg-transparent" : "bg-brt-green"}`} />
            </div>

            {/* Station row */}
            <div className="flex-1 pb-1 pl-3">
              <button
                onClick={() => setExpandedId(isExpanded ? null : station.id)}
                className={`w-full rounded-xl text-left transition-all ${
                  isExpanded
                    ? isTerminus
                      ? "bg-emerald-50 dark:bg-emerald-950/50 p-4"
                      : "bg-stone-50 dark:bg-stone-900 p-4"
                    : "px-3 py-2.5 hover:bg-stone-50 dark:hover:bg-stone-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-stone-400">{station.route_order}</span>
                      <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-50">
                        {locale === "lo" ? station.name_lo : station.name}
                      </h2>
                      {isTerminus && (
                        <span className="shrink-0 rounded-full bg-brt-green/10 px-2 py-0.5 text-[10px] font-semibold text-brt-green dark:bg-emerald-900/50 dark:text-emerald-400">
                          {t.stationsPage.terminus}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-stone-500 dark:text-stone-400" lang={locale === "lo" ? "en" : "lo"}>
                      {locale === "lo" ? station.name : station.name_lo}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 shrink-0 text-stone-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="mt-3 border-t border-stone-200/60 pt-3 dark:border-stone-700/60">
                    {station.landmarks && (
                      <p className="mb-3 text-sm text-stone-600 dark:text-stone-400">
                        {station.landmarks}
                      </p>
                    )}
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brt-green px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brt-green/90"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                      </svg>
                      {t.stationsPage.getDirections}
                    </a>
                  </div>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
