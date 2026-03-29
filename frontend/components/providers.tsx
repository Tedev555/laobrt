"use client";

import { ReactNode } from "react";
import { LanguageProvider, Locale } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

export default function Providers({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <ThemeProvider>
      <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
