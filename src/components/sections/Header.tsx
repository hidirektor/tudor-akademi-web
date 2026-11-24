"use client";

import React, { useState } from "react";
import { ArrowRight, Calendar, Menu, X } from "lucide-react";
import BrandLogo from "@/components/widgets/BrandLogo";
import { useI18n } from "@/context/I18nContext";

interface HeaderProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const { messages } = useI18n();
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
    <header className="sticky top-0 z-50 bg-header-glass backdrop-blur-md border-b border-line transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg bg-brand text-on-dark font-semibold"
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
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  idx === 0
                    ? "text-ink font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                    : "text-ink-secondary hover:text-ink-brand"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => onOpenConsultation(0)}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-hover text-on-dark text-sm font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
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
            className="lg:hidden p-2.5 rounded-xl border border-line bg-surface text-ink hover:text-ink-brand transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-header-bg border-t border-line px-4 pt-4 pb-6 space-y-4">
          <nav
            aria-label={messages.a11y.mainNavigation}
            className="flex flex-col space-y-1"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-ink-secondary hover:text-ink hover:bg-brand-soft transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation(0);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-brand hover:bg-brand-hover text-on-dark font-semibold text-sm cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-gold-light" aria-hidden="true" />
            <span>{messages.header.cta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
