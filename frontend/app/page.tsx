import { getSystemInfo, getSchedules } from "@/lib/api";
import { SystemInfo, Schedule } from "@/lib/types";
import HomeContent from "@/components/home-content";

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

  return <HomeContent systemInfo={systemInfo} schedules={schedules} />;
}
