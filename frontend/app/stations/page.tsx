import { getStations } from "@/lib/api";
import { Station } from "@/lib/types";

export default async function StationsPage() {
  let stations: Station[] = [];
  let error = false;

  try {
    stations = await getStations();
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Stations
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        All 19 BRT stations along the Dongdok–Talat Sao corridor.
      </p>

      {error ? (
        <p className="mt-8 text-sm text-zinc-500">
          Unable to load stations. Make sure the backend is running.
        </p>
      ) : stations.length === 0 ? (
        <p className="mt-8 text-sm text-zinc-500">No stations found.</p>
      ) : (
        <div className="mt-8 space-y-3">
          {stations.map((station) => (
            <div
              key={station.id}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {station.route_order}. {station.name}
                  </h2>
                  <p className="text-sm text-zinc-500">{station.name_lo}</p>
                </div>
                <span className="text-xs text-zinc-400">
                  {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                </span>
              </div>
              {station.landmarks && (
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Nearby: {station.landmarks}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
