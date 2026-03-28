import { getStations } from "@/lib/api";
import { Station } from "@/lib/types";
import RouteMap from "@/components/route-map";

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
        19 BRT stations along the Dongdok–Talat Sao corridor.
      </p>

      {error ? (
        <p className="mt-8 text-sm text-zinc-500">
          Unable to load stations. Make sure the backend is running.
        </p>
      ) : stations.length === 0 ? (
        <p className="mt-8 text-sm text-zinc-500">No stations found.</p>
      ) : (
        <div className="mt-8">
          <RouteMap stations={stations} />
        </div>
      )}
    </div>
  );
}
