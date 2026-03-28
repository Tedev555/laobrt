"use client";

import { Schedule } from "@/lib/types";
import { useTranslation } from "@/lib/i18n";

interface ScheduleTableProps {
  schedules: Schedule[];
  direction?: "northbound" | "southbound";
}

export default function ScheduleTable({ schedules, direction }: ScheduleTableProps) {
  const { t } = useTranslation();

  if (!direction) {
    const northbound = schedules.filter((s) => s.direction === "northbound");
    const southbound = schedules.filter((s) => s.direction === "southbound");
    return (
      <div className="space-y-8">
        <DirectionSection title={t.schedulePage.northbound} schedules={northbound} />
        <DirectionSection title={t.schedulePage.southbound} schedules={southbound} />
      </div>
    );
  }

  return <DirectionSection schedules={schedules} />;
}

function DirectionSection({ title, schedules }: { title?: string; schedules: Schedule[] }) {
  const { t } = useTranslation();

  if (schedules.length === 0) {
    return (
      <div>
        {title && <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-50">{title}</h3>}
        <p className="text-sm text-stone-500">{t.schedulePage.noData}</p>
      </div>
    );
  }

  return (
    <div>
      {title && <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-50">{title}</h3>}
      <div className="space-y-3">
        {schedules.map((s) => {
          const isPeak = s.period === "peak";
          return (
            <div
              key={s.id}
              className={`flex items-center justify-between rounded-xl border p-4 ${
                isPeak
                  ? "border-amber-200 bg-amber-50/50 dark:border-amber-800/60 dark:bg-amber-950/30"
                  : "border-sky-200 bg-sky-50/50 dark:border-sky-800/60 dark:bg-sky-950/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isPeak
                      ? "bg-amber-200 text-amber-800 dark:bg-amber-800 dark:text-amber-200"
                      : "bg-sky-200 text-sky-800 dark:bg-sky-800 dark:text-sky-200"
                  }`}
                >
                  {isPeak ? t.common.peak : t.common.offPeak}
                </span>
                <span className="text-sm text-stone-700 dark:text-stone-300">
                  {s.start_time} – {s.end_time}
                </span>
              </div>
              <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                {t.common.everyMin(s.frequency_min)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
