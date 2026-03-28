import { getSchedules, getSystemInfo } from "@/lib/api";
import { Schedule, SystemInfo } from "@/lib/types";
import ScheduleContent from "@/components/schedule-content";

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

  return <ScheduleContent schedules={schedules} systemInfo={systemInfo} error={error} />;
}
