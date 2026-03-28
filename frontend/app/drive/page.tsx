import { getStations } from "@/lib/api";
import { Station } from "@/lib/types";
import DriverRegistrationContent from "@/components/driver-registration-content";

export default async function DrivePage() {
  let stations: Station[] = [];

  try {
    stations = await getStations();
  } catch {
    // Stations needed for route step; form still usable without them
  }

  return <DriverRegistrationContent stations={stations} />;
}
