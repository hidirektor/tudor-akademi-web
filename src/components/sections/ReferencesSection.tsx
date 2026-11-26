"use client";

import React, { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";

type FilterKey = "all" | "yks" | "lgs" | "parent";

export default function ReferencesSection() {
  const { messages } = useI18n();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const railRef = useRef<HTMLDivElement>(null);
  const [scrollBounds, setScrollBounds] = useState({ previous: false, next: false });

  const filterButtons: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: messages.references.filters.all },
    { key: "yks", label: messages.references.filters.yks },
    { key: "lgs", label: messages.references.filters.lgs },
    { key: "parent", label: messages.references.filters.parent },
  ];

  const visibleItems =
    activeFilter === "all"
      ? messages.references.items
      : messages.references.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateScrollBounds = () => {
      const previous = rail.scrollLeft > 1;
      const next = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setScrollBounds((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      );
    };

    updateScrollBounds();
    const observer = new ResizeObserver(updateScrollBounds);
    observer.observe(rail);
    rail.addEventListener("scroll", updateScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateScrollBounds);
    };
  }, [activeFilter, visibleItems.length]);

  const moveReferences = (direction: "previous" | "next") => {
    const rail = railRef.current;
    const firstCard = rail?.firstElementChild;
    const secondCard = firstCard?.nextElementSibling;
    if (!rail || !firstCard || !secondCard || !scrollBounds[direction]) return;

    const step =
      secondCard.getBoundingClientRect().left -
      firstCard.getBoundingClientRect().left;
    rail.scrollBy({ left: direction === "next" ? step : -step });
  };

  const canScrollReferences =
    visibleItems.length > 1 && (scrollBounds.previous || scrollBounds.next);

  return (
    <section id="references" className="py-16 sm:py-24 bg-canvas scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2">
            <LaurelIcon className="w-5 h-7" />
            <p className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-ink-brand">
              {messages.references.eyebrow}
            </p>
          </div>

          <h2
            id="references-title"
            className="font-serif text-3xl sm:text-4xl text-ink font-medium"
          >
            <span>{messages.references.titlePrefix} </span>
            <span className="italic text-ink-brand">
              {messages.references.titleAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {messages.references.description}
          </p>
        </div>

        {/* 4 Academic Outcome Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {messages.references.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-surface border border-line theme-card-border p-5 sm:p-6 text-center theme-shadow-card"
            >
              <p className="font-serif text-2xl sm:text-3xl font-bold text-ink-brand">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-ink-secondary">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Category Filter Pills & Horizontal Scroll Controls */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto overscroll-x-contain py-0.5 sm:overflow-visible sm:flex-wrap sm:gap-2.5">
            {filterButtons.map((btn) => {
              const isSelected = activeFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setActiveFilter(btn.key)}
                  aria-pressed={isSelected}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-brand text-on-dark border-brand"
                      : "bg-surface text-ink-secondary border-line hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {canScrollReferences && (
            <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
              {(
                [
                  {
                    direction: "previous",
                    label: messages.a11y.previousReferences,
                    icon: ChevronLeft,
                  },
                  {
                    direction: "next",
                    label: messages.a11y.nextReferences,
                    icon: ChevronRight,
                  },
                ] as const
              ).map(({ direction, label, icon: Icon }) => (
                <button
                  key={direction}
                  type="button"
                  aria-label={label}
                  aria-controls="references-rail"
                  aria-disabled={!scrollBounds[direction]}
                  onClick={() => moveReferences(direction)}
                  className="grid size-9 sm:size-11 cursor-pointer place-items-center rounded-xl border border-line-strong bg-surface text-ink-brand transition-colors hover:border-line-gold aria-disabled:cursor-default aria-disabled:opacity-40"
                >
                  <Icon className="size-4 sm:size-5" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Horizontally Scrollable Testimonial & Reference Cards */}
        <div
          key={activeFilter}
          id="references-rail"
          ref={railRef}
          role="region"
          aria-labelledby="references-title"
          tabIndex={canScrollReferences ? 0 : undefined}
          className="grid grid-flow-col auto-cols-[min(87%,24rem)] snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overscroll-x-contain px-1 py-2 motion-safe:scroll-smooth focus-visible:-outline-offset-2 sm:auto-cols-[calc((100%_-_2.5rem)/2)] lg:auto-cols-[calc((100%_-_3rem)/3)] lg:gap-6"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="snap-start min-w-0 rounded-3xl bg-surface border border-line theme-card-border p-6 sm:p-7 flex flex-col justify-between gap-6 theme-shadow-card hover:border-line-strong transition-colors"
            >
              <div className="space-y-4">
                {/* Top Rating + Verified Pill */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center gap-1"
                    aria-label={messages.a11y.fiveStarRating}
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-surface text-ink text-[0.7rem] font-semibold">
                    <Award className="w-3.5 h-3.5 text-ink-brand" aria-hidden="true" />
                    <span>{messages.references.verifiedLabel}</span>
                  </span>
                </div>

                {/* Achievement Banner */}
                <div className="px-3.5 py-2 rounded-xl bg-brand-soft border border-line-subtle">
                  <p className="text-xs font-bold text-ink-brand tracking-wide">
                    {item.achievement}
                  </p>
                </div>

                {/* Quote Body */}
                <div className="relative pt-1">
                  <Quote
                    className="w-6 h-6 text-gold opacity-60 mb-2"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.quote}
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-line-subtle flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif font-bold text-base text-ink">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-muted">{item.role}</p>
                </div>
                <span className="text-[0.7rem] font-semibold px-2.5 py-1 rounded-lg bg-muted-bg text-ink-secondary text-right">
                  {item.program}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
