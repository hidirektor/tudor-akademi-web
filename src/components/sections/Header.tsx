"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const desktopNavRef = useRef<HTMLElement>(null);

  const navLinks = [
    { href: "#home", label: messages.header.nav.home },
    { href: "#packages", label: messages.header.nav.packages },
    { href: "#about", label: messages.header.nav.about },
    { href: "#references", label: messages.header.nav.references },
    { href: "#shop", label: messages.header.nav.shop },
    { href: "#process", label: messages.header.nav.process },
  ];

  useLayoutEffect(() => {
    const nav = desktopNavRef.current;
    const activeLink = nav?.querySelector<HTMLAnchorElement>('[aria-current="location"]');
    if (!nav || !activeLink) return;

    const positionIndicator = () => {
      nav.style.setProperty("--nav-indicator-offset", `${activeLink.offsetLeft}px`);
      nav.style.setProperty("--nav-indicator-width", `${activeLink.offsetWidth}px`);
    };

    positionIndicator();
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [activeHref]);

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
          <a href="#home" className="shrink-0 rounded-lg">
            <BrandLogo />
          </a>

          {/* Center Navigation */}
          <nav
            ref={desktopNavRef}
            aria-label={messages.a11y.mainNavigation}
            className="relative hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`whitespace-nowrap py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink-brand focus-visible:text-ink-brand"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <span className="header-nav-indicator" aria-hidden="true" />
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
            aria-controls="mobile-navigation"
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
      <div
        id="mobile-navigation"
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-250 lg:hidden ${
          mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="max-h-[calc(100dvh-5rem)] space-y-4 overflow-y-auto border-b border-line bg-header-bg px-4 pt-4 pb-6">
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
                    onClick={() => setMobileOpen(false)}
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
        </div>
      </div>
    </header>
  );
}
