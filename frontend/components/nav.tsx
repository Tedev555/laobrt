"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export default function Nav() {
  const pathname = usePathname();
  const { locale, t, setLocale } = useTranslation();
  const { theme, mounted, toggleTheme } = useTheme();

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
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:bg-stone-800"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            suppressHydrationWarning
          >
            {mounted ? (
              theme === "dark" ? (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>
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
