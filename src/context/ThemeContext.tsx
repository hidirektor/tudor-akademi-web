"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";
export type ContrastMode = "normal" | "high";

interface ThemeContextValue {
  themeMode: ThemeMode;
  contrastMode: ContrastMode;
  isHighContrast: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  setContrastMode: (contrast: ContrastMode) => void;
  toggleHighContrast: () => void;
}

const THEME_STORAGE_KEY = "tudor-theme-mode";
const CONTRAST_STORAGE_KEY = "tudor-contrast-mode";
const STORE_EVENT = "tudor-theme-change";

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getClientThemeSnapshot(): ThemeMode {
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function getClientContrastSnapshot(): ContrastMode {
  const saved = window.localStorage.getItem(CONTRAST_STORAGE_KEY);
  if (saved === "high" || saved === "normal") {
    return saved;
  }
  return window.matchMedia("(prefers-contrast: more)").matches ? "high" : "normal";
}

function getServerContrastSnapshot(): ContrastMode {
  return "normal";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeMode = useSyncExternalStore(
    subscribeStore,
    getClientThemeSnapshot,
    getServerThemeSnapshot,
  );

  const contrastMode = useSyncExternalStore(
    subscribeStore,
    getClientContrastSnapshot,
    getServerContrastSnapshot,
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeMode);
    document.documentElement.setAttribute("data-contrast", contrastMode);
  }, [themeMode, contrastMode]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const toggleThemeMode = useCallback(() => {
    const next: ThemeMode = getClientThemeSnapshot() === "light" ? "dark" : "light";
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const setContrastMode = useCallback((contrast: ContrastMode) => {
    window.localStorage.setItem(CONTRAST_STORAGE_KEY, contrast);
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const toggleHighContrast = useCallback(() => {
    const next: ContrastMode =
      getClientContrastSnapshot() === "normal" ? "high" : "normal";
    window.localStorage.setItem(CONTRAST_STORAGE_KEY, next);
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        contrastMode,
        isHighContrast: contrastMode === "high",
        setThemeMode,
        toggleThemeMode,
        setContrastMode,
        toggleHighContrast,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("ThemeProvider missing");
  }
  return ctx;
}
