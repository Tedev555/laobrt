import { getFeederRoutes, getStations } from "@/lib/api";
import { FeederRoute, Station } from "@/lib/types";
import RoutesContent from "@/components/routes-content";

export default async function RoutesPage() {
  let routes: FeederRoute[] = [];
  let stations: Station[] = [];
  let error = false;

  try {
    [routes, stations] = await Promise.all([getFeederRoutes(), getStations()]);
  } catch {
    error = true;
  }

  return <RoutesContent routes={routes} stations={stations} error={error} />;
}
