"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  House,
  Menu,
  MessagesSquare,
  Route,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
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
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: "#home", label: messages.header.nav.home, icon: House },
    { href: "#packages", label: messages.header.nav.packages, icon: BookOpen },
    { href: "#about", label: messages.header.nav.about, icon: UserRound },
    { href: "#references", label: messages.header.nav.references, icon: MessagesSquare },
    { href: "#shop", label: messages.header.nav.shop, icon: ShoppingBag },
    { href: "#process", label: messages.header.nav.process, icon: Route },
  ];

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      mobileTriggerRef.current?.focus();
    };

    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !mobilePanelRef.current?.contains(target) &&
        !mobileTriggerRef.current?.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileOpen]);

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
          <a href="#home" onClick={() => setMobileOpen(false)} className="shrink-0 rounded-lg">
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
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? messages.a11y.closeMenu : messages.a11y.openMenu}
            className="relative grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface text-ink transition-colors hover:border-line-gold hover:text-ink-brand aria-expanded:border-line-gold aria-expanded:bg-brand-soft aria-expanded:text-ink-brand cursor-pointer lg:hidden"
          >
            <Menu
              className={`absolute size-6 motion-safe:transition-[rotate,opacity] ${mobileOpen ? "-rotate-45 opacity-0" : "opacity-100"}`}
              aria-hidden="true"
            />
            <X
              className={`absolute size-6 motion-safe:transition-[rotate,opacity] ${mobileOpen ? "opacity-100" : "rotate-45 opacity-0"}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        ref={mobilePanelRef}
        id="mobile-navigation"
        inert={!mobileOpen}
        className={`absolute inset-x-4 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-header-bg p-3 theme-shadow-strong sm:right-6 sm:left-auto sm:w-96 lg:hidden motion-safe:transition-[opacity,translate,visibility] motion-safe:duration-200 ${
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label={messages.a11y.mainNavigation}>
          <ul className="space-y-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = activeHref === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border-line-gold bg-brand-soft text-ink-brand"
                        : "border-transparent text-ink-secondary hover:bg-surface hover:text-ink focus-visible:text-ink"
                    }`}
                  >
                    <Icon className="size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-3 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation(0);
            }}
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-brand-hover"
          >
            <Calendar className="size-4 text-gold-light" aria-hidden="true" />
            {messages.header.cta}
          </button>
        </div>
      </div>
    </header>
  );
}
