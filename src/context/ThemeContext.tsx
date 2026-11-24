"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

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

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyDomAttributes(mode: ThemeMode, contrast: ContrastMode) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", mode);
  document.documentElement.setAttribute("data-contrast", contrast);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("light");
  const [contrastMode, setContrastModeState] = useState<ContrastMode>("normal");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const savedContrast = window.localStorage.getItem(CONTRAST_STORAGE_KEY);

    const resolvedTheme: ThemeMode =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    const resolvedContrast: ContrastMode =
      savedContrast === "high" || savedContrast === "normal"
        ? savedContrast
        : window.matchMedia("(prefers-contrast: more)").matches
          ? "high"
          : "normal";

    setThemeModeState(resolvedTheme);
    setContrastModeState(resolvedContrast);
    applyDomAttributes(resolvedTheme, resolvedContrast);
  }, []);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setThemeModeState(mode);
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      applyDomAttributes(mode, contrastMode);
    },
    [contrastMode],
  );

  const toggleThemeMode = useCallback(() => {
    setThemeModeState((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      applyDomAttributes(next, contrastMode);
      return next;
    });
  }, [contrastMode]);

  const setContrastMode = useCallback(
    (contrast: ContrastMode) => {
      setContrastModeState(contrast);
      window.localStorage.setItem(CONTRAST_STORAGE_KEY, contrast);
      applyDomAttributes(themeMode, contrast);
    },
    [themeMode],
  );

  const toggleHighContrast = useCallback(() => {
    setContrastModeState((prev) => {
      const next: ContrastMode = prev === "normal" ? "high" : "normal";
      window.localStorage.setItem(CONTRAST_STORAGE_KEY, next);
      applyDomAttributes(themeMode, next);
      return next;
    });
  }, [themeMode]);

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
