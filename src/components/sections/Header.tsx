"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Calendar, Menu, X } from "lucide-react";
import BrandLogo from "@/components/widgets/BrandLogo";
import { useI18n } from "@/context/I18nContext";

interface HeaderProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

const SECTION_IDS = [
  "home",
  "packages",
  "about",
  "references",
  "shop",
  "process",
] as const;

const SCROLL_CONTAINER_ID = "app-scroll-container";

export default function Header({ onOpenConsultation }: HeaderProps) {
  const { messages } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");

  const navLinks = [
    { href: "#home", label: messages.header.nav.home },
    { href: "#packages", label: messages.header.nav.packages },
    { href: "#about", label: messages.header.nav.about },
    { href: "#references", label: messages.header.nav.references },
    { href: "#shop", label: messages.header.nav.shop },
    { href: "#process", label: messages.header.nav.process },
  ];

  useEffect(() => {
    const scrollContainer = document.getElementById(SCROLL_CONTAINER_ID);

    const updateActiveSection = () => {
      const triggerOffset = 160;
      let current = "#home";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = `#${id}`;
        }
      }

      if (scrollContainer) {
        const atBottom =
          scrollContainer.scrollHeight -
            scrollContainer.scrollTop -
            scrollContainer.clientHeight <
          48;
        if (atBottom) {
          current = "#process";
        }
      }

      setActiveHref((prev) => (prev === current ? prev : current));
    };

    const rafId = window.requestAnimationFrame(updateActiveSection);

    scrollContainer?.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.cancelAnimationFrame(rafId);
      scrollContainer?.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-header-glass backdrop-blur-md border-b border-line transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg bg-brand text-on-dark font-semibold"
      >
        {messages.a11y.skipToContent}
      </a>

      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Crest & Wordmark */}
          <a
            href="#home"
            onClick={() => setActiveHref("#home")}
            className="shrink-0 rounded-lg"
          >
            <BrandLogo />
          </a>

          {/* Center Navigation */}
          <nav
            aria-label={messages.a11y.mainNavigation}
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1.5 text-sm transition-colors ${
                    isActive
                      ? "text-ink font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                      : "font-medium text-ink-secondary hover:text-ink-brand"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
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
            {navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-base transition-colors ${
                    isActive
                      ? "bg-brand-soft text-ink-brand font-semibold"
                      : "font-medium text-ink-secondary hover:text-ink hover:bg-brand-soft"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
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
