import { getStations } from "@/lib/api";
import { Station } from "@/lib/types";
import StationSearch from "@/components/station-search";

export default async function StationsPage() {
  let stations: Station[] = [];
  let error = false;

  try {
    stations = await getStations();
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        Stations
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        19 stops along the Dongdok–Talat Sao corridor
      </p>

      {error ? (
        <p className="mt-8 text-sm text-stone-500">
          Unable to load stations. Make sure the backend is running.
        </p>
      ) : stations.length === 0 ? (
        <p className="mt-8 text-sm text-stone-500">No stations found.</p>
      ) : (
        <div className="mt-4">
          <StationSearch stations={stations} />
        </div>
      )}
    </div>
  );
}
