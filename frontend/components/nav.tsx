"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/stations", label: "Stations" },
  { href: "/schedule", label: "Schedule" },
  { href: "/routes", label: "Routes" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-stone-900 dark:text-stone-50">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brt-green text-xs font-bold text-white">B</span>
          BRT
        </Link>
        <div className="hidden gap-6 text-sm font-medium sm:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive
                    ? "text-brt-green font-semibold dark:text-emerald-400"
                    : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
