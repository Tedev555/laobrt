import { Schedule } from "@/lib/types";

interface ScheduleTableProps {
  schedules: Schedule[];
}

export default function ScheduleTable({ schedules }: ScheduleTableProps) {
  const northbound = schedules.filter((s) => s.direction === "northbound");
  const southbound = schedules.filter((s) => s.direction === "southbound");

  return (
    <div className="space-y-8">
      <DirectionSection title="Northbound (Talat Sao → Dongdok)" schedules={northbound} />
      <DirectionSection title="Southbound (Dongdok → Talat Sao)" schedules={southbound} />
    </div>
  );
}

function DirectionSection({ title, schedules }: { title: string; schedules: Schedule[] }) {
  if (schedules.length === 0) {
    return (
      <div>
        <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
        <p className="text-sm text-zinc-500">No schedule data available.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            <tr>
              <th className="pb-2 pr-4 font-medium">Period</th>
              <th className="pb-2 pr-4 font-medium">Time Range</th>
              <th className="pb-2 font-medium">Frequency</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700 dark:text-zinc-300">
            {schedules.map((s) => {
              const isPeak = s.period === "peak";
              return (
                <tr
                  key={s.id}
                  className={`border-b ${
                    isPeak
                      ? "border-l-2 border-l-amber-400 border-b-zinc-100 dark:border-b-zinc-800"
                      : "border-l-2 border-l-blue-400 border-b-zinc-100 dark:border-b-zinc-800"
                  }`}
                >
                  <td className="py-2.5 pl-3 pr-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        isPeak
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
                          : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      }`}
                    >
                      {isPeak ? "Peak" : "Off-peak"}
                    </span>
                  </td>
                  <td className="py-2.5 pr-4">
                    {s.start_time} – {s.end_time}
                  </td>
                  <td className="py-2.5 font-medium">
                    Every {s.frequency_min} min
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
