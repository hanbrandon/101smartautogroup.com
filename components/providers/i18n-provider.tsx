"use client";

import React, { createContext, useContext, useEffect, useCallback } from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  type Locale,
  localizePath as buildLocalizedPath,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n";

interface I18nContextValue {
  locale: Locale;
  t: Dictionary;
  localizePath: (path: string) => string;
  switchLocale: (nextLocale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale === "kr" ? "ko" : "en";
  }, [locale]);

  const localizePath = useCallback(
    (path: string) => buildLocalizedPath(path, locale),
    [locale],
  );

  const switchLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;

      // Persist explicit user choice for 1 year so middleware respects it
      document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

      const currentPath = stripLocalePrefix(window.location.pathname);
      const nextPath = buildLocalizedPath(currentPath, nextLocale);
      const search = window.location.search || "";
      const hash = window.location.hash || "";

      window.location.href = `${nextPath}${search}${hash}`;
    },
    [locale],
  );

  return (
    <I18nContext.Provider
      value={{ locale, t: dictionary, localizePath, switchLocale }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      locale: DEFAULT_LOCALE,
      t: getDictionary(DEFAULT_LOCALE),
      localizePath: (path: string) => buildLocalizedPath(path, DEFAULT_LOCALE),
      switchLocale: (nextLocale: Locale) => {
        if (typeof window === "undefined") return;
        document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
        const currentPath = stripLocalePrefix(window.location.pathname);
        window.location.href = buildLocalizedPath(currentPath, nextLocale);
      },
    };
  }
  return ctx;
}
