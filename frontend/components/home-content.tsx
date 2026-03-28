"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
import { SystemInfo, Schedule } from "@/lib/types";
import NextBusWidget from "@/components/next-bus-widget";

interface HomeContentProps {
  systemInfo: SystemInfo | null;
  schedules: Schedule[];
}

export default function HomeContent({ systemInfo, schedules }: HomeContentProps) {
  const { locale, t } = useTranslation();

  const now = new Date();
  const trialActive = systemInfo
    ? now >= new Date(systemInfo.free_trial.start_date) &&
      now <= new Date(systemInfo.free_trial.end_date)
    : false;
  const trialUpcoming = systemInfo
    ? now < new Date(systemInfo.free_trial.start_date)
    : false;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      {/* Trial banner */}
      {systemInfo && (trialActive || trialUpcoming) && (
        <div
          className={`mb-6 flex items-center gap-3 rounded-xl px-4 py-3 ${
            trialActive
              ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
              : "bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200"
          }`}
        >
          <span className="text-lg">{trialActive ? "\u2713" : "\u2192"}</span>
          <p className="text-sm font-medium">
            {trialActive
              ? t.home.freeRidesUntil
              : t.home.freeTrialStarts(systemInfo.free_trial.start_date)}
          </p>
        </div>
      )}

      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
          {t.home.title}
        </h1>
        <p className="mt-1 text-base text-stone-500 dark:text-stone-400" lang={locale === "lo" ? "en" : "lo"}>
          {t.home.subtitle}
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
          <span className="flex h-2 w-2 rounded-full bg-brt-green" />
          <span>{t.home.dongdok}</span>
          <span className="flex-1 border-t border-dashed border-stone-300 dark:border-stone-700" />
          <span>{t.home.talatSao}</span>
          <span className="flex h-2 w-2 rounded-full bg-brt-green" />
        </div>
      </div>

      {/* Next bus widget — primary content */}
      {schedules.length > 0 && (
        <div className="mb-8">
          <NextBusWidget schedules={schedules} />
        </div>
      )}

      {/* Quick actions */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        <Link
          href="/stations"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-800"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          {t.home.findStation}
        </Link>
        <Link
          href="/schedule"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-800"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          {t.home.fullSchedule}
        </Link>
        <Link
          href="/routes"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-800"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
          </svg>
          {t.home.connectingRoutes}
        </Link>
      </div>

      {/* System info summary */}
      {systemInfo && (
        <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">{t.home.systemInfo}</h2>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-lg font-bold text-stone-900 dark:text-stone-50">{systemInfo.route_info.length_km} {t.common.km}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t.home.route}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-stone-900 dark:text-stone-50">{systemInfo.route_info.total_stations}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t.home.stations}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-stone-900 dark:text-stone-50">{systemInfo.fleet.total_buses}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t.home.electricBuses}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-stone-900 dark:text-stone-50">{systemInfo.operating_hours.start}–{systemInfo.operating_hours.end}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t.home.dailyService}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
