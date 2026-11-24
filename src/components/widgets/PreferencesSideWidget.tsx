"use client";

import React, { useEffect, useRef, useState } from "react";
import { Contrast, Globe, Moon, SlidersHorizontal, Sun, X } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { useTheme } from "@/context/ThemeContext";

export default function PreferencesSideWidget() {
  const { locale, messages, setLocale } = useI18n();
  const {
    themeMode,
    isHighContrast,
    setThemeMode,
    setContrastMode,
  } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeModeLabel =
    themeMode === "light"
      ? messages.controls.lightMode
      : messages.controls.darkMode;

  const activeLocaleLabel =
    locale === "tr" ? messages.controls.trLabel : messages.controls.enLabel;

  return (
    <div
      ref={containerRef}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-center"
    >
      {open ? (
        <div
          role="dialog"
          aria-label={messages.floating.prefsTitle}
          className="w-72 sm:w-80 rounded-l-3xl bg-surface border border-r-0 border-line-strong theme-card-border p-5 theme-shadow-strong space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-line-subtle">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-brand-soft text-ink-brand flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-base font-bold text-ink">
                {messages.floating.prefsTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={messages.a11y.closeModal}
              className="p-1.5 rounded-xl border border-line text-ink-secondary hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 1. Language Segmented Selector */}
          <div className="space-y-2">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink-muted flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-ink-brand" aria-hidden="true" />
              <span>{messages.floating.prefsLanguageLabel}</span>
            </p>
            <div
              role="group"
              aria-label={messages.a11y.languageSelector}
              className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-section-alt border border-line-subtle"
            >
              <button
                type="button"
                onClick={() => setLocale("tr")}
                aria-pressed={locale === "tr"}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  locale === "tr"
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {messages.controls.trFull}
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  locale === "en"
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {messages.controls.enFull}
              </button>
            </div>
          </div>

          {/* 2. Light / Dark Mode Selector */}
          <div className="space-y-2">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink-muted">
              {messages.floating.prefsThemeLabel}
            </p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-section-alt border border-line-subtle">
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                aria-pressed={themeMode === "light"}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  themeMode === "light"
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{messages.controls.lightMode}</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                aria-pressed={themeMode === "dark"}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  themeMode === "dark"
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{messages.controls.darkMode}</span>
              </button>
            </div>
          </div>

          {/* 3. Contrast Level Selector (Applies to BOTH Light & Dark Modes) */}
          <div className="space-y-2">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink-muted flex items-center gap-1.5">
              <Contrast className="w-3.5 h-3.5 text-ink-brand" aria-hidden="true" />
              <span>{messages.floating.prefsContrastLabel}</span>
            </p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-section-alt border border-line-subtle">
              <button
                type="button"
                onClick={() => setContrastMode("normal")}
                aria-pressed={!isHighContrast}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  !isHighContrast
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {messages.floating.prefsStandardContrast}
              </button>
              <button
                type="button"
                onClick={() => setContrastMode("high")}
                aria-pressed={isHighContrast}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isHighContrast
                    ? "bg-brand text-on-dark theme-shadow-card"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {messages.controls.highContrast}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label={messages.floating.prefsTriggerAria}
          title={messages.floating.prefsTriggerAria}
          className="group flex items-center gap-2.5 pl-3 pr-2.5 sm:pl-4 sm:pr-3 py-3 rounded-l-2xl bg-surface hover:bg-brand text-ink hover:text-on-dark border border-r-0 border-line-strong hover:border-brand theme-shadow-strong transition-all duration-200 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl bg-brand group-hover:bg-gold text-on-dark group-hover:text-on-gold flex items-center justify-center shrink-0 transition-colors">
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          </span>

          <span className="hidden sm:flex flex-col items-start leading-tight text-left">
            <span className="text-xs font-bold tracking-wide">
              {messages.floating.prefsTrigger}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-gold-ink group-hover:text-gold-light mt-0.5 transition-colors">
              <span>{activeLocaleLabel}</span>
              <span className="w-1 h-1 rounded-full bg-current" aria-hidden="true" />
              <span>{activeModeLabel}</span>
              {isHighContrast && (
                <>
                  <span className="w-1 h-1 rounded-full bg-current" aria-hidden="true" />
                  <span>{messages.controls.highContrastShort}</span>
                </>
              )}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
