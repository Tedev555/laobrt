import { getStations } from "@/lib/api";
import { Station } from "@/lib/types";
import StationsContent from "@/components/stations-content";

export default async function StationsPage() {
  let stations: Station[] = [];
  let error = false;

  try {
    stations = await getStations();
  } catch {
    error = true;
  }

  return <StationsContent stations={stations} error={error} />;
}
