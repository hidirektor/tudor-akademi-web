"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckSquare,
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

  const products = storeData.products;

  const isTutoringProduct = (product: ShopierProduct) =>
    product.iconVariant === "math" || product.iconVariant === "root";

  const filteredProducts = products.filter((product) => {
    if (filter === "coaching") return !isTutoringProduct(product);
    if (filter === "tutoring") return isTutoringProduct(product);
    return true;
  });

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Executive Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-ink-brand">
              {messages.shopier.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-medium leading-tight">
              <span>{messages.shopier.titlePrefix} </span>
              <span className="italic text-ink-brand">
                {messages.shopier.titleAccent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {messages.shopier.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
          </div>
        </div>

        {/* Spacious Corporate Program & Service Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-surface border border-line p-10 text-center">
            <p className="text-sm text-ink-secondary">
              {messages.shopier.emptyMessage}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => {
              const copy = getProductCopy(product);
              const isForestAccent = product.coverVariant === "forest";

              return (
                <article
                  key={product.id}
                  className="group rounded-3xl bg-surface border border-line hover:border-line-gold theme-card-border theme-shadow-card hover:theme-shadow-strong flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Top Accent Strip + Header Meta */}
                  <div>
                    <div
                      className={`h-1.5 w-full ${
                        isForestAccent ? "bg-planner-forest" : "bg-workspace-rail"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="p-6 sm:p-7 space-y-5">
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
                      <div className="space-y-2">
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
                  <div className="px-6 py-5 sm:px-7 bg-section-alt border-t border-line-subtle flex items-center justify-between gap-4">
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
                      className="shrink-0 inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-on-dark text-xs sm:text-sm font-semibold transition-colors"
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
