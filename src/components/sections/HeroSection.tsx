"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Compass,
  ExternalLink,
  GraduationCap,
  Plus,
  Quote,
  Sigma,
  Star,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL } from "@/lib/constants";
import type { ShopierStoreData } from "@/types";

interface HeroSectionProps {
  storeData: ShopierStoreData;
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function HeroSection({
  storeData,
  onOpenConsultation,
}: HeroSectionProps) {
  const { messages } = useI18n();
  const ws = messages.heroWorkspace;

  const [activeProgramIdx, setActiveProgramIdx] = useState(0);

  const activeProgram = ws.programs[activeProgramIdx] ?? ws.programs[0];
  const RAIL_TOP_OFFSET = 28;
  const RAIL_ITEM_HEIGHT = 76;

  const matchedShopierProduct = storeData.products.find(
    (item) => item.id === activeProgram.shopierId,
  );
  const activeProductUrl = matchedShopierProduct
    ? matchedShopierProduct.url
    : SHOPIER_STORE_URL;
  const activeProductPrice = matchedShopierProduct
    ? matchedShopierProduct.priceFormatted
    : "";

  const renderProgramIcon = (icon: string, className: string) => {
    switch (icon) {
      case "graduation":
        return <GraduationCap className={className} aria-hidden="true" />;
      case "compass":
        return <Compass className={className} aria-hidden="true" />;
      case "book":
        return <BookOpen className={className} aria-hidden="true" />;
      case "calculator":
        return <Calculator className={className} aria-hidden="true" />;
      default:
        return <Sigma className={className} aria-hidden="true" />;
    }
  };

  return (
    <section id="home" className="relative scroll-mt-20">
      <div className="relative w-full min-h-[calc(100svh-5rem)] lg:h-[calc(100svh-5rem)] flex flex-col border-b border-line bg-surface overflow-hidden">
        {/* Mobile / Tablet Top Program Switcher Rail (< lg) */}
        <div
          role="tablist"
          aria-label={ws.railProgramsAria}
          className="lg:hidden bg-workspace-rail px-3 py-2.5 flex items-center gap-1.5 overflow-x-auto shrink-0"
        >
          {ws.programs.map((prog, idx) => {
            const isSelected = idx === activeProgramIdx;
            return (
              <button
                key={prog.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveProgramIdx(idx)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-surface text-ink-brand"
                    : "text-on-dark-secondary hover:text-on-dark"
                }`}
              >
                {renderProgramIcon(prog.icon, "w-4 h-4 shrink-0")}
                <span>{prog.railLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop 2-Pane Layout: Program Selector Rail + Clean Content Stage */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[104px_minmax(0,1fr)] xl:grid-cols-[112px_minmax(0,1fr)] min-h-0 w-full">
          {/* PANE 1: Sculpted Navy Program Selector Rail with Sliding Cutout */}
          <aside
            aria-label={ws.railProgramsAria}
            className="hidden lg:flex flex-col relative bg-surface h-full select-none min-h-0 overflow-hidden"
          >
            {/* Animated Sculpted Background Layer */}
            <div
              className="absolute inset-0 flex flex-col pointer-events-none"
              aria-hidden="true"
            >
              <div
                style={{
                  height: `${RAIL_TOP_OFFSET + activeProgramIdx * RAIL_ITEM_HEIGHT}px`,
                }}
                className="w-full shrink-0 bg-workspace-rail rounded-br-[28px] transition-[height] duration-300 ease-out"
              />
              <div
                style={{ height: `${RAIL_ITEM_HEIGHT}px` }}
                className="w-full shrink-0 bg-surface"
              />
              <div className="w-full flex-1 min-h-[28px] bg-workspace-rail rounded-tr-[28px]" />
            </div>

            {/* Fixed-Height Program Tabs */}
            <div
              role="tablist"
              style={{ paddingTop: `${RAIL_TOP_OFFSET}px` }}
              className="relative z-10 flex flex-col w-full"
            >
              {ws.programs.map((prog, idx) => {
                const isSelected = idx === activeProgramIdx;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveProgramIdx(idx)}
                    style={{ height: `${RAIL_ITEM_HEIGHT}px` }}
                    className={`group w-full shrink-0 flex flex-col items-center justify-center gap-1.5 px-2 text-center transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "text-ink-brand font-bold"
                        : "text-on-dark-secondary hover:text-on-dark font-medium"
                    }`}
                  >
                    {renderProgramIcon(
                      prog.icon,
                      `w-5 h-5 shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? "text-ink-brand"
                          : "text-on-dark-secondary group-hover:text-gold-light"
                      }`,
                    )}
                    <span className="text-xs leading-tight tracking-tight">
                      {prog.railLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* PANE 2: Clean Program Title, Description & Package Reviews */}
          <div className="bg-surface flex flex-col justify-center overflow-y-auto min-h-0 px-5 py-8 pb-10 sm:px-10 lg:px-14 lg:pb-24 xl:px-20">
            <div className="max-w-5xl w-full mx-auto space-y-8">
              {/* Top Breadcrumb & Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line-subtle">
                <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted min-w-0">
                  <span className="hidden sm:inline truncate">
                    {ws.breadcrumbRoot}
                  </span>
                  <ChevronRight
                    className="hidden sm:inline w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{activeProgram.categoryCrumb}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-ink truncate">
                    {activeProgram.docCrumb}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeProductPrice && (
                    <span className="font-serif text-base sm:text-lg font-bold text-ink px-3 py-1.5 rounded-xl bg-brand-soft border border-line-subtle">
                      {activeProductPrice}
                    </span>
                  )}

                  <a
                    href={activeProductUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line-strong bg-surface hover:border-brand text-ink text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-ink-brand" aria-hidden="true" />
                    <span>{ws.shopierBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenConsultation(activeProgram.modalIndex)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-on-dark text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{ws.consultBtn}</span>
                  </button>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-4">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-ink leading-tight tracking-tight">
                  {activeProgram.headline}
                </h1>
                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl">
                  {activeProgram.overview}
                </p>
              </div>

              {/* Reviews From Participants Who Bought This Package */}
              <div className="pt-2">
                <div
                  key={activeProgram.id}
                  className="grid grid-flow-col auto-cols-[85%] snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overscroll-x-contain -mx-1 px-1 pb-2 motion-safe:scroll-smooth md:grid-flow-row md:grid-cols-2 md:auto-cols-auto md:gap-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
                >
                  {activeProgram.reviews.map((review) => (
                    <article
                      key={review.name}
                      className="snap-start min-w-0 rounded-2xl bg-workspace-sidebar border border-line theme-card-border p-5 sm:p-6 flex flex-col justify-between gap-5 theme-shadow-card"
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div
                            className="inline-flex items-center gap-1"
                            aria-label={messages.a11y.fiveStarRating}
                          >
                            {[0, 1, 2, 3, 4].map((starIdx) => (
                              <Star
                                key={starIdx}
                                className="w-3.5 h-3.5 fill-gold text-gold"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-brand-soft text-ink-brand text-[0.7rem] font-semibold">
                            {review.achievement}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <Quote
                            className="w-5 h-5 text-gold opacity-60"
                            aria-hidden="true"
                          />
                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {review.quote}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-line-subtle flex items-center justify-between gap-2">
                        <div>
                          <p className="font-serif font-bold text-sm sm:text-base text-ink">
                            {review.name}
                          </p>
                          <p className="text-xs text-ink-muted">{review.role}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Elevated z-30 Centered Mouse Scroll Badge Above Hero (Desktop only) */}
        <a
          href="#packages"
          className="group hidden lg:flex absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-scroll-badge-bg text-scroll-badge-text border border-scroll-badge-border theme-card-border theme-shadow-strong hover:-translate-y-0.5 transition-all"
        >
          <span className="w-5 h-8 rounded-full border-2 border-gold flex justify-center pt-1.5 shrink-0">
            <span
              className="w-1.5 h-2 rounded-full bg-gold hero-mouse-wheel"
              aria-hidden="true"
            />
          </span>
          <span className="text-[0.64rem] font-bold tracking-[0.2em] uppercase whitespace-nowrap leading-none">
            {messages.hero.scrollLabel}
          </span>
        </a>
      </div>
    </section>
  );
}
