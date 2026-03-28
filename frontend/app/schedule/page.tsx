import { getSchedules, getSystemInfo } from "@/lib/api";
import { Schedule, SystemInfo } from "@/lib/types";
import ScheduleTable from "@/components/schedule-table";
import NextBusIndicator from "@/components/next-bus-indicator";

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
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Schedule
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Bus frequencies for the Dongdok–Talat Sao corridor.
      </p>

      {systemInfo && (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Service hours: {systemInfo.operating_hours.start} –{" "}
          {systemInfo.operating_hours.end} daily
        </p>
      )}

      <div className="mt-8">
        {error ? (
          <p className="text-sm text-zinc-500">
            Unable to load schedules. Make sure the backend is running.
          </p>
        ) : (
          <>
            {schedules.length > 0 && (
              <div className="mb-8">
                <NextBusIndicator schedules={schedules} />
              </div>
            )}
            <ScheduleTable schedules={schedules} />
          </>
        )}
      </div>
    </div>
  );
}
