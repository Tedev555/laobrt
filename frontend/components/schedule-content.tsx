"use client";

import { useTranslation } from "@/lib/i18n";
import { Schedule, SystemInfo } from "@/lib/types";
import NextBusWidget from "@/components/next-bus-widget";
import DirectionTabs from "@/components/direction-tabs";

interface ScheduleContentProps {
  schedules: Schedule[];
  systemInfo: SystemInfo | null;
  error: boolean;
}

export default function ScheduleContent({ schedules, systemInfo, error }: ScheduleContentProps) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        {t.schedulePage.title}
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {t.schedulePage.subtitle}
        {systemInfo && (
          <span> — {systemInfo.operating_hours.start}–{systemInfo.operating_hours.end} {t.schedulePage.daily}</span>
        )}
      </p>

      <div className="mt-6">
        {error ? (
          <p className="text-sm text-stone-500">
            {t.schedulePage.errorLoading}
          </p>
        ) : (
          <>
            {schedules.length > 0 && (
              <div className="mb-6">
                <NextBusWidget schedules={schedules} compact />
              </div>
            )}
            <DirectionTabs schedules={schedules} />
          </>
        )}
      </div>
    </div>
  );
}
