"use client";

import { useEffect, useState } from "react";
import { Schedule } from "@/lib/types";

interface NextBusIndicatorProps {
  schedules: Schedule[];
}

function getActiveSchedule(schedules: Schedule[]): {
  schedule: Schedule;
  minutesUntilNext: number;
} | null {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  // Check northbound schedules (same frequency for both directions)
  const northbound = schedules.filter((s) => s.direction === "northbound");

  for (const s of northbound) {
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

export default function NextBusIndicator({ schedules }: NextBusIndicatorProps) {
  const [active, setActive] = useState<{
    schedule: Schedule;
    minutesUntilNext: number;
  } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => setActive(getActiveSchedule(schedules));
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, [schedules]);

  if (!mounted) return null;

  if (!active) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Service is currently closed
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Buses operate 6:00 AM – 10:00 PM daily
        </p>
      </div>
    );
  }

  const isPeak = active.schedule.period === "peak";

  return (
    <div
      className={`rounded-lg border px-5 py-4 ${
        isPeak
          ? "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950"
          : "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`text-lg font-semibold ${
              isPeak
                ? "text-amber-800 dark:text-amber-200"
                : "text-blue-800 dark:text-blue-200"
            }`}
          >
            Next bus in ~{active.minutesUntilNext} min
          </p>
          <p
            className={`mt-1 text-sm ${
              isPeak
                ? "text-amber-600 dark:text-amber-300"
                : "text-blue-600 dark:text-blue-300"
            }`}
          >
            {isPeak ? "Peak hours" : "Off-peak hours"} — buses every{" "}
            {active.schedule.frequency_min} minutes ({active.schedule.start_time}{" "}
            – {active.schedule.end_time})
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            isPeak
              ? "bg-amber-200 text-amber-800 dark:bg-amber-800 dark:text-amber-200"
              : "bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200"
          }`}
        >
          {isPeak ? "Peak" : "Off-peak"}
        </span>
      </div>
    </div>
  );
}
