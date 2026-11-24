"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Sigma,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import type { PlannerIconVariant, ShopierProduct, ShopierStoreData } from "@/types";

interface ShopierSectionProps {
  storeData: ShopierStoreData;
}

type CategoryFilter = "all" | "coaching" | "tutoring";

export default function ShopierSection({ storeData }: ShopierSectionProps) {
  const { messages } = useI18n();
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const productsRef = useRef<HTMLDivElement>(null);
  const [scrollBounds, setScrollBounds] = useState({ previous: false, next: false });

  const products = storeData.products;

  const isTutoringProduct = (product: ShopierProduct) =>
    product.iconVariant === "math" || product.iconVariant === "root";

  const filteredProducts = products.filter((product) => {
    if (filter === "coaching") return !isTutoringProduct(product);
    if (filter === "tutoring") return isTutoringProduct(product);
    return true;
  });

  useEffect(() => {
    const rail = productsRef.current;
    if (!rail) return;

    const updateScrollBounds = () => {
      const previous = rail.scrollLeft > 1;
      const next = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setScrollBounds((current) =>
        current.previous === previous && current.next === next ? current : { previous, next },
      );
    };

    const observer = new ResizeObserver(updateScrollBounds);
    observer.observe(rail);
    rail.addEventListener("scroll", updateScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateScrollBounds);
    };
  }, [filter, filteredProducts.length]);

  const moveProducts = (direction: "previous" | "next") => {
    const rail = productsRef.current;
    const firstCard = rail?.firstElementChild;
    const secondCard = firstCard?.nextElementSibling;
    if (!rail || !firstCard || !secondCard || !scrollBounds[direction]) return;

    const step = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left;
    rail.scrollBy({ left: direction === "next" ? step : -step });
  };

  const canScrollProducts = filteredProducts.length > 1 && (scrollBounds.previous || scrollBounds.next);

  const getProductCopy = (product: ShopierProduct) => {
    const map = messages.shopier.productsById as Record<
      string,
      | {
          examTag: string;
          shortTitle: string;
          categoryLabel: string;
          description: string;
        }
      | undefined
    >;
    const localized = map[product.id];
    if (localized) {
      return localized;
    }
    const firstSpace = product.rawTitle.indexOf(" ");
    const examTag =
      firstSpace > 0 ? product.rawTitle.slice(0, firstSpace) : product.rawTitle;
    const shortTitle =
      firstSpace > 0 ? product.rawTitle.slice(firstSpace + 1) : product.rawTitle;
    return {
      examTag,
      shortTitle,
      categoryLabel: messages.shopier.defaultCategory,
      description: product.rawDescription,
    };
  };

  const renderPlannerIcon = (variant: PlannerIconVariant) => {
    const cls = "w-5 h-5 text-gold";
    switch (variant) {
      case "calendar":
        return <Calendar className={cls} aria-hidden="true" />;
      case "book":
        return <BookOpen className={cls} aria-hidden="true" />;
      case "check":
        return <CheckSquare className={cls} aria-hidden="true" />;
      case "math":
        return <Calculator className={cls} aria-hidden="true" />;
      default:
        return <Sigma className={cls} aria-hidden="true" />;
    }
  };

  const filterTabs: Array<{ key: CategoryFilter; label: string }> = [
    { key: "all", label: messages.shopier.filters.all },
    { key: "coaching", label: messages.shopier.filters.coaching },
    { key: "tutoring", label: messages.shopier.filters.tutoring },
  ];

  return (
    <section
      id="shop"
      className="py-16 sm:py-24 bg-section-alt border-y border-line-subtle scroll-mt-20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        {/* Top Executive Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-ink-brand">
              {messages.shopier.eyebrow}
            </p>
            <h2 id="shop-title" className="font-serif text-3xl sm:text-4xl text-ink font-medium leading-tight">
              <span>{messages.shopier.titlePrefix} </span>
              <span className="italic text-ink-brand">
                {messages.shopier.titleAccent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {messages.shopier.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            {/* Category Filter Pills */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-surface border border-line">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-brand text-on-dark theme-shadow-card"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Full Store Link */}
            <a
              href={storeData.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-line-strong bg-surface hover:border-brand hover:text-ink-brand text-ink text-xs sm:text-sm font-semibold transition-colors theme-shadow-card"
            >
              <span>{messages.shopier.storeCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            {canScrollProducts && (
              <div className="ml-auto flex items-center gap-2 lg:ml-0">
                {([
                  { direction: "previous", label: messages.a11y.previousProducts, icon: ChevronLeft },
                  { direction: "next", label: messages.a11y.nextProducts, icon: ChevronRight },
                ] as const).map(({ direction, label, icon: Icon }) => (
                  <button
                    key={direction}
                    type="button"
                    aria-label={label}
                    aria-controls="shop-products"
                    aria-disabled={!scrollBounds[direction]}
                    onClick={() => moveProducts(direction)}
                    className="grid size-11 cursor-pointer place-items-center rounded-xl border border-line-strong bg-surface text-ink-brand transition-colors hover:border-line-gold aria-disabled:cursor-default aria-disabled:opacity-40"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-surface border border-line p-10 text-center">
            <p className="text-sm text-ink-secondary">
              {messages.shopier.emptyMessage}
            </p>
          </div>
        ) : (
          <div
            key={filter}
            id="shop-products"
            ref={productsRef}
            role="region"
            aria-labelledby="shop-title"
            tabIndex={canScrollProducts ? 0 : undefined}
            className="grid grid-flow-col auto-cols-[min(87%,24rem)] snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overscroll-x-contain px-1 py-2 motion-safe:scroll-smooth focus-visible:-outline-offset-2 sm:auto-cols-[calc((100%_-_2.5rem)/2)] lg:auto-cols-[calc((100%_-_3rem)/3)] lg:gap-6"
          >
            {filteredProducts.map((product) => {
              const copy = getProductCopy(product);
              const isForestAccent = product.coverVariant === "forest";

              return (
                <article
                  key={product.id}
                  className="group flex min-w-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:border-line-gold motion-safe:hover:-translate-y-1 theme-card-border theme-shadow-card hover:theme-shadow-strong"
                >
                  {/* Top Accent Strip + Header Meta */}
                  <div>
                    <div
                      className={`h-1.5 w-full ${
                        isForestAccent ? "bg-planner-forest" : "bg-workspace-rail"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="p-5 sm:p-7 space-y-5">
                      {/* Icon Emblem + Badges */}
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`w-12 h-12 rounded-2xl border border-line-gold flex items-center justify-center shrink-0 theme-shadow-card ${
                            isForestAccent
                              ? "bg-planner-forest"
                              : "bg-workspace-rail"
                          }`}
                        >
                          {renderPlannerIcon(product.iconVariant)}
                        </span>

                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-brand-soft text-ink-brand text-[0.68rem] font-bold">
                            {copy.categoryLabel}
                          </span>
                          {product.isDigital && (
                            <span className="px-2.5 py-1 rounded-full bg-gold-surface text-ink text-[0.68rem] font-semibold">
                              {messages.shopier.digitalProduct}
                            </span>
                          )}
                          <span className="px-2.5 py-1 rounded-full bg-forest-soft text-ink text-[0.68rem] font-semibold">
                            {product.inStock
                              ? messages.shopier.inStock
                              : messages.shopier.outOfStock}
                          </span>
                        </div>
                      </div>

                      {/* Exam Tag, Title & Description */}
                      <div className="space-y-2 wrap-anywhere">
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-gold-ink">
                          {copy.examTag}
                        </p>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug">
                          {copy.shortTitle}
                        </h3>
                        {copy.description && (
                          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed pt-1">
                            {copy.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Tuition & High-Contrast Action Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle bg-section-alt px-4 py-4 sm:px-7 sm:py-5">
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-muted">
                        {messages.shopier.priceLabel}
                      </p>
                      {product.priceFormatted && (
                        <p className="font-serif text-xl sm:text-2xl font-bold text-ink mt-0.5">
                          {product.priceFormatted}
                        </p>
                      )}
                    </div>

                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand px-3 py-3 text-xs font-semibold text-on-dark transition-colors hover:bg-brand-hover sm:px-5 sm:text-sm"
                    >
                      <span>{messages.shopier.viewProduct}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
