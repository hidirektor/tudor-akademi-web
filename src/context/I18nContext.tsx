"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import trMessages from "@/i18n/locales/tr.json";
import enMessagesJson from "@/i18n/locales/en.json";
import { DEFAULT_LOCALE } from "@/lib/preferences";

export type Locale = "tr" | "en";
export type Messages = typeof trMessages;

// Compile-time strict schema check: en.json MUST match tr.json 1:1 with zero missing keys
const enMessages: Messages = enMessagesJson;

export const DICTIONARIES: Record<Locale, Messages> = {
  tr: trMessages,
  en: enMessages,
};

const LOCALE_STORAGE_KEY = "tudor-locale";
const LOCALE_EVENT = "tudor-locale-change";

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getClientLocaleSnapshot(): Locale {
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "tr" || stored === "en") {
    return stored;
  }
  return DEFAULT_LOCALE;
}

function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = DICTIONARIES[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    window.dispatchEvent(new Event(LOCALE_EVENT));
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
