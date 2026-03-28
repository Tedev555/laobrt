import { Station } from "@/lib/types";

interface RouteMapProps {
  stations: Station[];
}

export default function RouteMap({ stations }: RouteMapProps) {
  return (
    <div className="relative">
      {stations.map((station, index) => {
        const isFirst = index === 0;
        const isLast = index === stations.length - 1;
        const isTerminus = station.is_terminus;

        return (
          <div key={station.id} className="relative flex">
            {/* Line and dot column */}
            <div className="flex flex-col items-center w-10 shrink-0">
              {/* Top line segment */}
              <div
                className={`w-0.5 flex-1 ${
                  isFirst ? "bg-transparent" : "bg-emerald-500"
                }`}
              />
              {/* Station dot */}
              <div
                className={`shrink-0 rounded-full border-2 border-emerald-500 ${
                  isTerminus
                    ? "h-5 w-5 bg-emerald-500"
                    : "h-3 w-3 bg-white dark:bg-zinc-950"
                }`}
              />
              {/* Bottom line segment */}
              <div
                className={`w-0.5 flex-1 ${
                  isLast ? "bg-transparent" : "bg-emerald-500"
                }`}
              />
            </div>

            {/* Station info card */}
            <div className="flex-1 pb-4 pl-4">
              <div
                className={`rounded-lg border p-4 ${
                  isTerminus
                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
                        {station.route_order}. {station.name}
                      </h2>
                      {isTerminus && (
                        <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                          Terminus
                        </span>
                      )}
                    </div>
                    <p
                      className="text-sm text-zinc-500 dark:text-zinc-400"
                      lang="lo"
                    >
                      {station.name_lo}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                  </span>
                </div>
                {station.landmarks && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {station.landmarks}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
