import { getFeederRoutes, getStations } from "@/lib/api";
import { FeederRoute, Station } from "@/lib/types";
import Link from "next/link";

export default async function RoutesPage() {
  let routes: FeederRoute[] = [];
  let stations: Station[] = [];
  let error = false;

  try {
    [routes, stations] = await Promise.all([getFeederRoutes(), getStations()]);
  } catch {
    error = true;
  }

  const stationMap = new Map(stations.map((s) => [s.id, s]));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Connecting Routes
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Feeder bus routes that connect to the BRT corridor.
      </p>

      {error ? (
        <p className="mt-8 text-sm text-zinc-500">
          Unable to load routes. Make sure the backend is running.
        </p>
      ) : routes.length === 0 ? (
        <p className="mt-8 text-sm text-zinc-500">No connecting routes found.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {routes.map((route) => {
            const connectedStation = route.connects_to_station_id
              ? stationMap.get(route.connects_to_station_id)
              : null;

            return (
              <div
                key={route.id}
                className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {route.name}
                    </h2>
                    {connectedStation && (
                      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        Connects to{" "}
                        <Link
                          href="/stations"
                          className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          {connectedStation.name}
                        </Link>{" "}
                        BRT Station
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Every {route.frequency_min} min
                    </span>
                  </div>
                </div>
                {route.launched_date && (
                  <p className="mt-2 text-xs text-zinc-400">
                    Launched {route.launched_date}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
