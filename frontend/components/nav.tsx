"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/lib/i18n";

export default function Nav() {
  const pathname = usePathname();
  const { locale, t, setLocale } = useTranslation();

  const links = [
    { href: "/stations", label: t.nav.stations },
    { href: "/schedule", label: t.nav.schedule },
    { href: "/routes", label: t.nav.routes },
    { href: "/drive", label: t.nav.drive },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-stone-900 dark:text-stone-50">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brt-green text-xs font-bold text-white">B</span>
          BRT
        </Link>
        <div className="flex items-center gap-6">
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
          <button
            onClick={() => setLocale(locale === "lo" ? "en" : "lo")}
            className="flex h-8 items-center gap-1 rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-600 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:bg-stone-800"
          >
            <span className={locale === "lo" ? "text-brt-green dark:text-emerald-400" : ""}>ລາວ</span>
            <span className="text-stone-300 dark:text-stone-600">/</span>
            <span className={locale === "en" ? "text-brt-green dark:text-emerald-400" : ""}>EN</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
