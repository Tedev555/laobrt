"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Schedule } from "@/lib/types";
import { useTranslation } from "@/lib/i18n";

interface NextBusWidgetProps {
  schedules: Schedule[];
  compact?: boolean;
}

function getCurrentPeriod(
  schedules: Schedule[],
  direction: "northbound" | "southbound"
): {
  schedule: Schedule;
  minutesUntilNext: number;
} | null {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  const filtered = schedules.filter((s) => s.direction === direction);

  for (const s of filtered) {
    const [startH, startM] = s.start_time.split(":").map(Number);
    const [endH, endM] = s.end_time.split(":").map(Number);
    const startMin = startH * 60 + startM;
    const endMin = endH * 60 + endM;

    if (currentMinutes >= startMin && currentMinutes < endMin) {
      const minutesSinceStart = currentMinutes - startMin;
      const minutesUntilNext =
        s.frequency_min - (minutesSinceStart % s.frequency_min);
      return { schedule: s, minutesUntilNext };
    }
  }
  return null;
}

export default function NextBusWidget({ schedules, compact }: NextBusWidgetProps) {
  const { t } = useTranslation();
  const [direction, setDirection] = useState<"northbound" | "southbound">("northbound");
  const [current, setCurrent] = useState<{
    schedule: Schedule;
    minutesUntilNext: number;
  } | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const update = () => setCurrent(getCurrentPeriod(schedules, direction));
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, [schedules, direction]);

  if (!mounted) return null;

  const isPeak = current?.schedule.period === "peak";

  return (
    <div className={`rounded-2xl border overflow-hidden ${
      current
        ? isPeak
          ? "border-amber-200 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:border-amber-800 dark:from-amber-950 dark:to-amber-950/50"
          : "border-sky-200 bg-gradient-to-br from-sky-50 to-sky-100/50 dark:border-sky-800 dark:from-sky-950 dark:to-sky-950/50"
        : "border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900"
    }`}>
      {/* Direction toggle */}
      <div className="flex border-b border-stone-200/60 dark:border-stone-700/60">
        <button
          onClick={() => setDirection("northbound")}
          className={`flex-1 py-2.5 text-center text-xs font-semibold transition-colors ${
            direction === "northbound"
              ? "bg-brt-green/10 text-brt-green dark:bg-emerald-900/30 dark:text-emerald-400"
              : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-300"
          }`}
        >
          {t.common.toDongdok}
        </button>
        <button
          onClick={() => setDirection("southbound")}
          className={`flex-1 py-2.5 text-center text-xs font-semibold transition-colors border-l border-stone-200/60 dark:border-stone-700/60 ${
            direction === "southbound"
              ? "bg-brt-green/10 text-brt-green dark:bg-emerald-900/30 dark:text-emerald-400"
              : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-300"
          }`}
        >
          {t.common.toTalatSao}
        </button>
      </div>

      <div className={compact ? "px-4 py-4" : "px-5 py-5"}>
        {current ? (
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Pulsing live dot */}
              <div className="relative flex h-3 w-3 shrink-0">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  isPeak ? "bg-amber-400" : "bg-sky-400"
                }`} />
                <span className={`relative inline-flex h-3 w-3 rounded-full ${
                  isPeak ? "bg-amber-500" : "bg-sky-500"
                }`} />
              </div>
              <div>
                <p className={`${compact ? "text-2xl" : "text-3xl sm:text-4xl"} font-bold tracking-tight ${
                  isPeak
                    ? "text-amber-800 dark:text-amber-200"
                    : "text-sky-800 dark:text-sky-200"
                }`}>
                  ~{current.minutesUntilNext} {t.common.min}
                </p>
                <p className={`mt-0.5 text-sm ${
                  isPeak
                    ? "text-amber-700/80 dark:text-amber-300/80"
                    : "text-sky-700/80 dark:text-sky-300/80"
                }`}>
                  {isPeak ? t.common.peak : t.common.offPeak} — {t.common.everyMin(current.schedule.frequency_min)}
                  {!compact && (
                    <span className="hidden sm:inline"> ({current.schedule.start_time} – {current.schedule.end_time})</span>
                  )}
                </p>
              </div>
            </div>
            <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
              isPeak
                ? "bg-amber-200 text-amber-800 dark:bg-amber-800 dark:text-amber-200"
                : "bg-sky-200 text-sky-800 dark:bg-sky-800 dark:text-sky-200"
            }`}>
              {isPeak ? t.common.peak : t.common.offPeak}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
            </svg>
            <div>
              <p className="font-semibold text-stone-700 dark:text-stone-300">{t.common.serviceClosed}</p>
              <p className="text-sm text-stone-500 dark:text-stone-400">{t.common.nextServiceAt}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
