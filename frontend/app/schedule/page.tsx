import { getSchedules } from "@/lib/api";
import { Schedule } from "@/lib/types";
import ScheduleTable from "@/components/schedule-table";

export default async function SchedulePage() {
  let schedules: Schedule[] = [];
  let error = false;

  try {
    schedules = await getSchedules();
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

      <div className="mt-8">
        {error ? (
          <p className="text-sm text-zinc-500">
            Unable to load schedules. Make sure the backend is running.
          </p>
        ) : (
          <ScheduleTable schedules={schedules} />
        )}
      </div>
    </div>
  );
}
