"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
import { FeederRoute, Station } from "@/lib/types";

interface RoutesContentProps {
  routes: FeederRoute[];
  stations: Station[];
  error: boolean;
}

export default function RoutesContent({ routes, stations, error }: RoutesContentProps) {
  const { locale, t } = useTranslation();

  const stationMap = new Map(stations.map((s) => [s.id, s]));

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        {t.routesPage.title}
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {t.routesPage.subtitle}
      </p>

      {error ? (
        <p className="mt-8 text-sm text-stone-500">
          {t.routesPage.errorLoading}
        </p>
      ) : routes.length === 0 ? (
        <p className="mt-8 text-sm text-stone-500">{t.routesPage.noRoutes}</p>
      ) : (
        <div className="mt-6 space-y-3">
          {routes.map((route) => {
            const connectedStation = route.connects_to_station_id
              ? stationMap.get(route.connects_to_station_id)
              : null;

            return (
              <div
                key={route.id}
                className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-50">
                      {route.name}
                    </h2>
                    {connectedStation && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="flex h-2 w-2 shrink-0 rounded-full bg-brt-green" />
                        <Link
                          href="/stations"
                          className="text-sm text-brt-green hover:underline dark:text-emerald-400"
                        >
                          {locale === "lo" ? connectedStation.name_lo : connectedStation.name}
                        </Link>
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    {t.routesPage.everyMin(route.frequency_min)}
                  </span>
                </div>
                {route.launched_date && (
                  <p className="mt-3 text-xs text-stone-400">
                    {t.routesPage.launched(route.launched_date)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
