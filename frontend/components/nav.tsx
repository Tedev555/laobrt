import Link from "next/link";

export default function Nav() {
  return (
    <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          BRT Vientiane
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link
            href="/stations"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Stations
          </Link>
          <Link
            href="/schedule"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Schedule
          </Link>
        </div>
      </div>
    </nav>
  );
}
