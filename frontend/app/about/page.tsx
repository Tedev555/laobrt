import { getSystemInfo } from "@/lib/api";
import { SystemInfo } from "@/lib/types";

export default async function AboutPage() {
  let info: SystemInfo | null = null;
  let error = false;

  try {
    info = await getSystemInfo();
  } catch {
    error = true;
  }

  if (error || !info) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          About
        </h1>
        <p className="mt-8 text-sm text-zinc-500">
          Unable to load system information. Make sure the backend is running.
        </p>
      </div>
    );
  }

  const now = new Date();
  const trialActive =
    now >= new Date(info.free_trial.start_date) &&
    now <= new Date(info.free_trial.end_date);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        About BRT Vientiane
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {info.project_background.name}
      </p>

      <div className="mt-8 space-y-8">
        {/* Overview */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Overview
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Route length" value={`${info.route_info.length_km} km`} />
            <Stat label="Stations" value={String(info.route_info.total_stations)} />
            <Stat label="Fleet" value={`${info.fleet.total_buses} buses`} />
            <Stat label="Capacity" value={`${info.fleet.seats_per_bus} seats/bus`} />
          </div>
          <div className="mt-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <dl className="space-y-2 text-sm">
              <Row label="Operating hours" value={`${info.operating_hours.start} – ${info.operating_hours.end} daily`} />
              <Row label="Route" value={`${info.route_info.northern_terminus} → ${info.route_info.southern_terminus}`} />
              <Row label="Bus type" value={`${info.fleet.type} (${info.bus_specs.length_m}m)`} />
            </dl>
          </div>
        </section>

        {/* Free Trial */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Free Trial Period
          </h2>
          <div
            className={`mt-4 rounded-lg border p-4 ${
              trialActive
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <p className={`text-sm font-medium ${trialActive ? "text-emerald-800 dark:text-emerald-200" : "text-zinc-700 dark:text-zinc-300"}`}>
              {trialActive ? "Currently active" : "Trial period"}:{" "}
              {info.free_trial.start_date} to {info.free_trial.end_date}
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Normal fares begin {info.free_trial.fare_start_date}
            </p>
          </div>
        </section>

        {/* Bus Specifications */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Bus Specifications
          </h2>
          <div className="mt-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <dl className="space-y-2 text-sm">
              <Row label="Length" value={`${info.bus_specs.length_m} meters`} />
              <Row label="Doors" value={`${info.bus_specs.doors} (2 on each side)`} />
              <Row label="Manufacturer" value={info.bus_specs.manufacturer} />
              <Row label="Guidance" value={info.bus_specs.guidance} />
            </dl>
            <div className="mt-3 flex flex-wrap gap-2">
              {info.bus_specs.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Lane Rules */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Lane Rules
          </h2>
          <div className="mt-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <dl className="space-y-2 text-sm">
              <Row label="Exclusive hours" value={`${info.lane_rules.exclusive_start} – ${info.lane_rules.exclusive_end}`} />
              <Row label="Open to traffic" value={`${info.lane_rules.open_start} – ${info.lane_rules.open_end}`} />
            </dl>
            <div className="mt-3">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Exceptions:
              </p>
              <ul className="mt-1 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                {info.lane_rules.exceptions.map((e) => (
                  <li key={e}>• {e}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Phase 2 */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Phase 2 Expansion
          </h2>
          <p className="mt-2 text-sm text-zinc-500">Target: {info.phase2.target}</p>
          <div className="mt-4 space-y-3">
            {info.phase2.extensions.map((ext) => (
              <div
                key={ext.destination}
                className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
              >
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  {ext.destination}
                </p>
                <p className="mt-1 text-sm text-zinc-500">via {ext.road}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Major Roads */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Major Roads Served
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {info.major_roads.roads.map((road) => (
              <span
                key={road}
                className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {road}
              </span>
            ))}
          </div>
        </section>

        {/* Project Background */}
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Project Background
          </h2>
          <div className="mt-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <dl className="space-y-2 text-sm">
              <Row label="Project" value={info.project_background.name} />
              <Row
                label="Total investment"
                value={`USD ${(info.project_background.total_investment_usd / 1_000_000).toFixed(1)} million`}
              />
              <Row label="Future upgrade" value={info.project_background.future_upgrade} />
            </dl>
            <div className="mt-3">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Supported by:
              </p>
              <ul className="mt-1 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                {info.project_background.funders.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{value}</p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{label}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-zinc-500 dark:text-zinc-400">{label}</dt>
      <dd className="text-right font-medium text-zinc-900 dark:text-zinc-50">{value}</dd>
    </div>
  );
}
