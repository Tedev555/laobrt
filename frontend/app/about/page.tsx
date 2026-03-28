import { getSystemInfo } from "@/lib/api";
import { SystemInfo } from "@/lib/types";
import CollapsibleSection from "@/components/collapsible-section";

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
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
          About
        </h1>
        <p className="mt-8 text-sm text-stone-500">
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
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        About BRT Vientiane
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {info.project_background.name}
      </p>

      <div className="mt-6">
        {/* Overview — always open */}
        <CollapsibleSection title="Overview" defaultOpen>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Route length" value={`${info.route_info.length_km} km`} />
            <Stat label="Stations" value={String(info.route_info.total_stations)} />
            <Stat label="Fleet" value={`${info.fleet.total_buses} buses`} />
            <Stat label="Capacity" value={`${info.fleet.seats_per_bus} seats/bus`} />
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <Row label="Operating hours" value={`${info.operating_hours.start} – ${info.operating_hours.end} daily`} />
            <Row label="Route" value={`${info.route_info.northern_terminus} \u2192 ${info.route_info.southern_terminus}`} />
            <Row label="Bus type" value={`${info.fleet.type} (${info.bus_specs.length_m}m)`} />
          </div>
        </CollapsibleSection>

        {/* Free Trial — open if active */}
        <CollapsibleSection title="Free Trial Period" defaultOpen={trialActive}>
          <div
            className={`rounded-xl p-4 ${
              trialActive
                ? "bg-emerald-50 dark:bg-emerald-950/50"
                : "bg-stone-50 dark:bg-stone-900"
            }`}
          >
            <p className={`text-sm font-medium ${trialActive ? "text-emerald-800 dark:text-emerald-200" : "text-stone-700 dark:text-stone-300"}`}>
              {trialActive ? "Currently active" : "Trial period"}:{" "}
              {info.free_trial.start_date} to {info.free_trial.end_date}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              Normal fares begin {info.free_trial.fare_start_date}
            </p>
          </div>
        </CollapsibleSection>

        {/* Bus Specifications — collapsed */}
        <CollapsibleSection title="Bus Specifications">
          <div className="space-y-2 text-sm">
            <Row label="Length" value={`${info.bus_specs.length_m} meters`} />
            <Row label="Doors" value={`${info.bus_specs.doors} (2 on each side)`} />
            <Row label="Manufacturer" value={info.bus_specs.manufacturer} />
            <Row label="Guidance" value={info.bus_specs.guidance} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {info.bus_specs.features.map((f) => (
              <span
                key={f}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600 dark:bg-stone-800 dark:text-stone-400"
              >
                {f}
              </span>
            ))}
          </div>
        </CollapsibleSection>

        {/* Lane Rules — collapsed */}
        <CollapsibleSection title="Lane Rules">
          <div className="space-y-2 text-sm">
            <Row label="Exclusive hours" value={`${info.lane_rules.exclusive_start} – ${info.lane_rules.exclusive_end}`} />
            <Row label="Open to traffic" value={`${info.lane_rules.open_start} – ${info.lane_rules.open_end}`} />
          </div>
          <div className="mt-3">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Exceptions:</p>
            <ul className="mt-1 space-y-1 text-sm text-stone-600 dark:text-stone-400">
              {info.lane_rules.exceptions.map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-stone-400" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </CollapsibleSection>

        {/* Phase 2 — collapsed */}
        <CollapsibleSection title="Phase 2 Expansion">
          <p className="mb-3 text-sm text-stone-500">Target: {info.phase2.target}</p>
          <div className="space-y-3">
            {info.phase2.extensions.map((ext) => (
              <div
                key={ext.destination}
                className="rounded-xl border border-stone-200 p-4 dark:border-stone-800"
              >
                <p className="font-medium text-stone-900 dark:text-stone-50">{ext.destination}</p>
                <p className="mt-1 text-sm text-stone-500">via {ext.road}</p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Major Roads — collapsed */}
        <CollapsibleSection title="Major Roads Served">
          <div className="flex flex-wrap gap-2">
            {info.major_roads.roads.map((road) => (
              <span
                key={road}
                className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-600 dark:bg-stone-800 dark:text-stone-400"
              >
                {road}
              </span>
            ))}
          </div>
        </CollapsibleSection>

        {/* Project Background — collapsed */}
        <CollapsibleSection title="Project Background">
          <div className="space-y-2 text-sm">
            <Row label="Project" value={info.project_background.name} />
            <Row
              label="Total investment"
              value={`USD ${(info.project_background.total_investment_usd / 1_000_000).toFixed(1)} million`}
            />
            <Row label="Future upgrade" value={info.project_background.future_upgrade} />
          </div>
          <div className="mt-3">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Supported by:</p>
            <ul className="mt-1 space-y-1 text-sm text-stone-600 dark:text-stone-400">
              {info.project_background.funders.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-stone-400" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </CollapsibleSection>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
      <p className="text-lg font-bold text-stone-900 dark:text-stone-50">{value}</p>
      <p className="text-xs text-stone-500 dark:text-stone-400">{label}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-stone-500 dark:text-stone-400">{label}</dt>
      <dd className="text-right font-medium text-stone-900 dark:text-stone-50">{value}</dd>
    </div>
  );
}
