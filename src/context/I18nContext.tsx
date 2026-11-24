"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import trMessages from "@/i18n/locales/tr.json";
import enMessagesJson from "@/i18n/locales/en.json";

export type Locale = "tr" | "en";
export type Messages = typeof trMessages;

// Compile-time strict schema check: en.json MUST match tr.json 1:1 with zero missing keys
const enMessages: Messages = enMessagesJson;

export const DICTIONARIES: Record<Locale, Messages> = {
  tr: trMessages,
  en: enMessages,
};

const LOCALE_STORAGE_KEY = "tudor-locale";

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr");

  useEffect(() => {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "tr" || stored === "en") {
      setLocaleState(stored);
      document.documentElement.lang = stored;
      document.title = DICTIONARIES[stored].meta.title;
      return;
    }
    const browserLang = window.navigator.language.toLowerCase();
    const detected: Locale = browserLang.startsWith("tr") ? "tr" : "en";
    setLocaleState(detected);
    document.documentElement.lang = detected;
    document.title = DICTIONARIES[detected].meta.title;
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    document.documentElement.lang = next;
    document.title = DICTIONARIES[next].meta.title;
  }, []);

  return (
    <I18nContext.Provider
      value={{
        locale,
        messages: DICTIONARIES[locale],
        setLocale,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("I18nProvider missing");
  }
  return ctx;
}
