import Link from "next/link";
import MobileNav from "./mobile-nav";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          BRT Vientiane
        </Link>
        <div className="hidden gap-6 text-sm font-medium sm:flex">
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
          <Link
            href="/routes"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Routes
          </Link>
          <Link
            href="/about"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            About
          </Link>
        </div>
        <MobileNav />
      </div>
    </nav>
  );
}
