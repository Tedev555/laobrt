import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        BRT Vientiane
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        Bus Rapid Transit information for the Dongdok–Talat Sao corridor.
        View station locations and check the schedule.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <Link
          href="/stations"
          className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
        >
          <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            Stations
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            View all 19 BRT stations along the corridor with nearby landmarks.
          </p>
        </Link>

        <Link
          href="/schedule"
          className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
        >
          <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            Schedule
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Check bus frequencies for peak and off-peak hours.
          </p>
        </Link>
      </div>
    </div>
  );
}
