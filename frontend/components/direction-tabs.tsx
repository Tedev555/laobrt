"use client";

import { useState } from "react";
import { Schedule } from "@/lib/types";
import { useTranslation } from "@/lib/i18n";
import ScheduleTable from "./schedule-table";

interface DirectionTabsProps {
  schedules: Schedule[];
}

export default function DirectionTabs({ schedules }: DirectionTabsProps) {
  const [direction, setDirection] = useState<"northbound" | "southbound">("northbound");
  const { t } = useTranslation();

  const filtered = schedules.filter((s) => s.direction === direction);

  return (
    <div>
      {/* Tabs */}
      <div className="flex rounded-xl border border-stone-200 bg-stone-50 p-1 dark:border-stone-800 dark:bg-stone-900">
        <button
          onClick={() => setDirection("northbound")}
          className={`flex-1 rounded-lg py-2.5 text-center text-sm font-medium transition-all ${
            direction === "northbound"
              ? "bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50"
              : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-300"
          }`}
        >
          {t.common.toDongdok}
        </button>
        <button
          onClick={() => setDirection("southbound")}
          className={`flex-1 rounded-lg py-2.5 text-center text-sm font-medium transition-all ${
            direction === "southbound"
              ? "bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50"
              : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-300"
          }`}
        >
          {t.common.toTalatSao}
        </button>
      </div>

      {/* Content */}
      <div className="mt-6">
        <ScheduleTable schedules={filtered} direction={direction} />
      </div>
    </div>
  );
}
