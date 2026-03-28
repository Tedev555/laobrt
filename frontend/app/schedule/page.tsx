import { getSchedules, getSystemInfo } from "@/lib/api";
import { Schedule, SystemInfo } from "@/lib/types";
import NextBusWidget from "@/components/next-bus-widget";
import DirectionTabs from "@/components/direction-tabs";

export default async function SchedulePage() {
  let schedules: Schedule[] = [];
  let systemInfo: SystemInfo | null = null;
  let error = false;

  try {
    [schedules, systemInfo] = await Promise.all([
      getSchedules(),
      getSystemInfo(),
    ]);
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        Schedule
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        Bus frequencies for the Dongdok–Talat Sao corridor
        {systemInfo && (
          <span> — {systemInfo.operating_hours.start}–{systemInfo.operating_hours.end} daily</span>
        )}
      </p>

      <div className="mt-6">
        {error ? (
          <p className="text-sm text-stone-500">
            Unable to load schedules. Make sure the backend is running.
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
