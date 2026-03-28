"use client";

import { useTranslation } from "@/lib/i18n";
import { Station } from "@/lib/types";
import StationSearch from "@/components/station-search";

interface StationsContentProps {
  stations: Station[];
  error: boolean;
}

export default function StationsContent({ stations, error }: StationsContentProps) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        {t.stationsPage.title}
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {t.stationsPage.subtitle}
      </p>

      {error ? (
        <p className="mt-8 text-sm text-stone-500">
          {t.stationsPage.errorLoading}
        </p>
      ) : stations.length === 0 ? (
        <p className="mt-8 text-sm text-stone-500">{t.stationsPage.noStations}</p>
      ) : (
        <div className="mt-4">
          <StationSearch stations={stations} />
        </div>
      )}
    </div>
  );
}
