"use client";

import { ReactNode } from "react";
import { LanguageProvider, Locale } from "@/lib/i18n";

export default function Providers({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>;
}
