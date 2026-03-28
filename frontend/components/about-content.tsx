"use client";

import { useTranslation } from "@/lib/i18n";
import { SystemInfo } from "@/lib/types";
import CollapsibleSection from "@/components/collapsible-section";

interface AboutContentProps {
  info: SystemInfo | null;
  error: boolean;
}

export default function AboutContent({ info, error }: AboutContentProps) {
  const { t } = useTranslation();

  if (error || !info) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
          {t.nav.about}
        </h1>
        <p className="mt-8 text-sm text-stone-500">
          {t.aboutPage.errorLoading}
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
        {t.aboutPage.title}
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {info.project_background.name}
      </p>

      <div className="mt-6">
        {/* Overview */}
        <CollapsibleSection title={t.aboutPage.overview} defaultOpen>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label={t.aboutPage.routeLength} value={`${info.route_info.length_km} ${t.common.km}`} />
            <Stat label={t.aboutPage.stations} value={String(info.route_info.total_stations)} />
            <Stat label={t.aboutPage.fleet} value={`${info.fleet.total_buses} ${t.aboutPage.buses}`} />
            <Stat label={t.aboutPage.capacity} value={`${info.fleet.seats_per_bus} ${t.aboutPage.seatsBus}`} />
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <Row label={t.aboutPage.operatingHours} value={`${info.operating_hours.start} – ${info.operating_hours.end} ${t.aboutPage.daily}`} />
            <Row label={t.aboutPage.routeLabel} value={`${info.route_info.northern_terminus} \u2192 ${info.route_info.southern_terminus}`} />
            <Row label={t.aboutPage.busType} value={`${info.fleet.type} (${info.bus_specs.length_m}m)`} />
          </div>
        </CollapsibleSection>

        {/* Free Trial */}
        <CollapsibleSection title={t.aboutPage.freeTrialPeriod} defaultOpen={trialActive}>
          <div
            className={`rounded-xl p-4 ${
              trialActive
                ? "bg-emerald-50 dark:bg-emerald-950/50"
                : "bg-stone-50 dark:bg-stone-900"
            }`}
          >
            <p className={`text-sm font-medium ${trialActive ? "text-emerald-800 dark:text-emerald-200" : "text-stone-700 dark:text-stone-300"}`}>
              {trialActive ? t.aboutPage.currentlyActive : t.aboutPage.trialPeriod}:{" "}
              {info.free_trial.start_date} to {info.free_trial.end_date}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              {t.aboutPage.normalFaresBegin(info.free_trial.fare_start_date)}
            </p>
          </div>
        </CollapsibleSection>

        {/* Bus Specifications */}
        <CollapsibleSection title={t.aboutPage.busSpecifications}>
          <div className="space-y-2 text-sm">
            <Row label={t.aboutPage.length} value={`${info.bus_specs.length_m} ${t.aboutPage.meters}`} />
            <Row label={t.aboutPage.doors} value={`${info.bus_specs.doors} ${t.aboutPage.doorsDetail}`} />
            <Row label={t.aboutPage.manufacturer} value={info.bus_specs.manufacturer} />
            <Row label={t.aboutPage.guidance} value={info.bus_specs.guidance} />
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

        {/* Lane Rules */}
        <CollapsibleSection title={t.aboutPage.laneRules}>
          <div className="space-y-2 text-sm">
            <Row label={t.aboutPage.exclusiveHours} value={`${info.lane_rules.exclusive_start} – ${info.lane_rules.exclusive_end}`} />
            <Row label={t.aboutPage.openToTraffic} value={`${info.lane_rules.open_start} – ${info.lane_rules.open_end}`} />
          </div>
          <div className="mt-3">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">{t.aboutPage.exceptions}</p>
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

        {/* Phase 2 */}
        <CollapsibleSection title={t.aboutPage.phase2Expansion}>
          <p className="mb-3 text-sm text-stone-500">{t.aboutPage.target} {info.phase2.target}</p>
          <div className="space-y-3">
            {info.phase2.extensions.map((ext) => (
              <div
                key={ext.destination}
                className="rounded-xl border border-stone-200 p-4 dark:border-stone-800"
              >
                <p className="font-medium text-stone-900 dark:text-stone-50">{ext.destination}</p>
                <p className="mt-1 text-sm text-stone-500">{t.aboutPage.via} {ext.road}</p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Major Roads */}
        <CollapsibleSection title={t.aboutPage.majorRoadsServed}>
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

        {/* Project Background */}
        <CollapsibleSection title={t.aboutPage.projectBackground}>
          <div className="space-y-2 text-sm">
            <Row label={t.aboutPage.project} value={info.project_background.name} />
            <Row
              label={t.aboutPage.totalInvestment}
              value={`USD ${(info.project_background.total_investment_usd / 1_000_000).toFixed(1)} ${t.aboutPage.million}`}
            />
            <Row label={t.aboutPage.futureUpgrade} value={info.project_background.future_upgrade} />
          </div>
          <div className="mt-3">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">{t.aboutPage.supportedBy}</p>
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
