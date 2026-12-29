"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { translations } from "./i18n";
import type { Locale, TranslationSet } from "./i18n";

type Theme = "light" | "dark";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: TranslationSet;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function isLocale(value: string): value is Locale {
  return value === "en" || value === "si" || value === "ta";
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("light");

  function setLocale(nextLocale: Locale) {
    if (isLocale(nextLocale)) setLocaleState(nextLocale);
  }

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translations[locale].siteTitle;
  }, [locale]);

  return (
    <SiteContext.Provider value={{ locale, setLocale, theme, toggleTheme, t: translations[locale] }}>
      <div className="site-shell" data-theme={theme} lang={locale}>
        {children}
      </div>
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used inside SiteProvider");
  return context;
}

