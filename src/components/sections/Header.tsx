"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Contrast,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import BrandLogo from "@/components/widgets/BrandLogo";
import { useI18n } from "@/context/I18nContext";
import { useTheme } from "@/context/ThemeContext";

interface HeaderProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const { locale, messages, setLocale } = useI18n();
  const { themeMode, isHighContrast, toggleThemeMode, toggleHighContrast } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: messages.header.nav.home },
    { href: "#packages", label: messages.header.nav.packages },
    { href: "#references", label: messages.header.nav.references },
    { href: "#shop", label: messages.header.nav.shop },
    { href: "#process", label: messages.header.nav.process },
    { href: "#about", label: messages.header.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 bg-header-glass backdrop-blur-md border-b border-line-on-dark">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg bg-gold text-on-gold font-semibold"
      >
        {messages.a11y.skipToContent}
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Crest & Wordmark */}
          <a href="#home" className="shrink-0 rounded-lg">
            <BrandLogo />
          </a>

          {/* Center Navigation */}
          <nav
            aria-label={messages.a11y.mainNavigation}
            className="hidden xl:flex items-center gap-6"
          >
            {navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  idx === 0
                    ? "text-on-dark after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                    : "text-on-dark-secondary hover:text-gold"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language + Theme + High Contrast + CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={messages.a11y.languageSelector}
              className="inline-flex items-center rounded-full border border-line-on-dark p-0.5 bg-header-bg"
            >
              <button
                type="button"
                onClick={() => setLocale("tr")}
                aria-pressed={locale === "tr"}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  locale === "tr"
                    ? "bg-gold text-on-gold"
                    : "text-on-dark-secondary hover:text-on-dark"
                }`}
              >
                {messages.controls.trLabel}
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-gold text-on-gold"
                    : "text-on-dark-secondary hover:text-on-dark"
                }`}
              >
                {messages.controls.enLabel}
              </button>
            </div>

            {/* Light / Dark Mode Button */}
            <button
              type="button"
              onClick={toggleThemeMode}
              aria-label={
                themeMode === "light"
                  ? messages.a11y.switchToDark
                  : messages.a11y.switchToLight
              }
              title={
                themeMode === "light"
                  ? messages.a11y.switchToDark
                  : messages.a11y.switchToLight
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line-on-dark bg-header-bg text-on-dark-secondary hover:text-gold hover:border-line-gold text-xs font-medium transition-colors cursor-pointer"
            >
              {themeMode === "light" ? (
                <Moon className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              )}
              <span>
                {themeMode === "light"
                  ? messages.controls.darkMode
                  : messages.controls.lightMode}
              </span>
            </button>

            {/* High Contrast Toggle (works in BOTH Light and Dark mode) */}
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={isHighContrast}
              aria-label={
                isHighContrast
                  ? messages.a11y.disableHighContrast
                  : messages.a11y.enableHighContrast
              }
              title={messages.controls.highContrast}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                isHighContrast
                  ? "bg-gold text-on-gold border-line-gold"
                  : "bg-header-bg text-on-dark-secondary border-line-on-dark hover:text-gold hover:border-line-gold"
              }`}
            >
              <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{messages.controls.highContrastShort}</span>
            </button>

            {/* Request Consultation CTA */}
            <button
              type="button"
              onClick={() => onOpenConsultation(0)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-line-gold bg-gold-surface text-on-dark hover:bg-gold hover:text-on-gold text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>{messages.header.cta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? messages.a11y.closeMenu : messages.a11y.openMenu}
            className="lg:hidden p-2.5 rounded-xl border border-line-on-dark text-on-dark hover:text-gold transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation & Accessibility Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-header-bg border-t border-line-on-dark px-4 pt-4 pb-6 space-y-5">
          <nav
            aria-label={messages.a11y.mainNavigation}
            className="flex flex-col space-y-1"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-on-dark-secondary hover:text-gold hover:bg-gold-surface transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-line-on-dark flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label={messages.a11y.languageSelector}
              className="inline-flex items-center rounded-full border border-line-on-dark p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("tr")}
                aria-pressed={locale === "tr"}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  locale === "tr" ? "bg-gold text-on-gold" : "text-on-dark-secondary"
                }`}
              >
                {messages.controls.trFull}
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  locale === "en" ? "bg-gold text-on-gold" : "text-on-dark-secondary"
                }`}
              >
                {messages.controls.enFull}
              </button>
            </div>

            <button
              type="button"
              onClick={toggleThemeMode}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-line-on-dark text-on-dark text-xs font-medium cursor-pointer"
            >
              {themeMode === "light" ? (
                <Moon className="w-4 h-4 text-gold" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-gold" aria-hidden="true" />
              )}
              <span>
                {themeMode === "light"
                  ? messages.controls.darkMode
                  : messages.controls.lightMode}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={isHighContrast}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer ${
                isHighContrast
                  ? "bg-gold text-on-gold border-line-gold"
                  : "text-on-dark border-line-on-dark"
              }`}
            >
              <Contrast className="w-4 h-4" aria-hidden="true" />
              <span>{messages.controls.highContrast}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation(0);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full gold-cta-surface font-semibold text-sm cursor-pointer"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>{messages.header.cta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
