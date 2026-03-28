import Link from "next/link";
import { getSystemInfo, getSchedules } from "@/lib/api";
import { SystemInfo, Schedule } from "@/lib/types";
import NextBusWidget from "@/components/next-bus-widget";

export default async function Home() {
  let systemInfo: SystemInfo | null = null;
  let schedules: Schedule[] = [];

  try {
    [systemInfo, schedules] = await Promise.all([
      getSystemInfo(),
      getSchedules(),
    ]);
  } catch {
    // Backend unavailable — show static fallback
  }

  const now = new Date();
  const trialActive = systemInfo
    ? now >= new Date(systemInfo.free_trial.start_date) &&
      now <= new Date(systemInfo.free_trial.end_date)
    : false;
  const trialUpcoming = systemInfo
    ? now < new Date(systemInfo.free_trial.start_date)
    : false;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {systemInfo && (trialActive || trialUpcoming) && (
        <div
          className={`mb-8 rounded-lg px-5 py-4 ${
            trialActive
              ? "bg-emerald-50 border border-emerald-200 dark:bg-emerald-950 dark:border-emerald-800"
              : "bg-blue-50 border border-blue-200 dark:bg-blue-950 dark:border-blue-800"
          }`}
        >
          <p
            className={`text-sm font-semibold ${
              trialActive
                ? "text-emerald-800 dark:text-emerald-200"
                : "text-blue-800 dark:text-blue-200"
            }`}
          >
            {trialActive
              ? "Ride for Free — Trial period active until 9 May 2026"
              : `Free trial starts ${systemInfo.free_trial.start_date}`}
          </p>
          <p
            className={`mt-1 text-sm ${
              trialActive
                ? "text-emerald-700 dark:text-emerald-300"
                : "text-blue-700 dark:text-blue-300"
            }`}
          >
            {trialActive
              ? "All BRT services are free during the trial period. Normal fares begin 10 May 2026."
              : "Normal fares begin after the trial period ends."}
          </p>
        </div>
      )}

      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        BRT Vientiane
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        Bus Rapid Transit information for the Dongdok–Talat Sao corridor.
      </p>

      {systemInfo && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {systemInfo.route_info.length_km} km
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Route length
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {systemInfo.route_info.total_stations}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Stations
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {systemInfo.fleet.total_buses}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Electric buses
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {systemInfo.operating_hours.start}–{systemInfo.operating_hours.end}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Operating hours
            </p>
          </div>
        </div>
      )}

      {schedules.length > 0 && (
        <div className="mt-8">
          <NextBusWidget schedules={schedules} />
        </div>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <Link
          href="/stations"
          className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
        >
          <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            Stations
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            View all 19 BRT stations along the corridor with nearby landmarks.
          </p>
        </Link>

        <Link
          href="/schedule"
          className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
        >
          <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            Schedule
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Check bus frequencies for peak and off-peak hours.
          </p>
        </Link>

        <Link
          href="/about"
          className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
        >
          <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            About
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Bus specs, lane rules, project background, and future plans.
          </p>
        </Link>
      </div>
    </div>
  );
}
