"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import type { CoverVariant, PlannerIconVariant, ShopierProduct, ShopierStoreData } from "@/types";

interface ShopierSectionProps {
  storeData: ShopierStoreData;
}

export default function ShopierSection({ storeData }: ShopierSectionProps) {
  const { messages } = useI18n();
  const [selectedId, setSelectedId] = useState<string | null>(
    storeData.products[0]?.id ?? null,
  );
  const [startIndex, setStartIndex] = useState(0);

  const products = storeData.products;
  const total = products.length;

  const handlePrev = () => {
    if (total === 0) return;
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setStartIndex((prev) => (prev + 1) % total);
  };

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

  const renderPlannerIcon = (variant: PlannerIconVariant, isLightCover: boolean) => {
    const iconColor = isLightCover ? "text-ink-burgundy" : "text-gold";
    const cls = `w-6 h-6 ${iconColor}`;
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
        return (
          <span
            className={`font-serif text-xl font-bold leading-none ${iconColor}`}
            aria-hidden="true"
          >
            {messages.shopier.mathSymbol}
          </span>
        );
    }
  };

  const getCoverClasses = (variant: CoverVariant) => {
    switch (variant) {
      case "cream":
        return {
          surface: "bg-planner-cream border-planner-cream-edge text-on-planner-light",
          spine: "bg-planner-cream-edge",
          isLight: true,
        };
      case "forest":
        return {
          surface: "bg-planner-forest border-planner-forest-edge text-on-planner-dark",
          spine: "bg-planner-forest-edge",
          isLight: false,
        };
      case "beige":
        return {
          surface: "bg-planner-beige border-planner-beige-edge text-on-planner-light",
          spine: "bg-planner-beige-edge",
          isLight: true,
        };
      default:
        return {
          surface: "bg-planner-burgundy border-planner-burgundy-edge text-on-planner-dark",
          spine: "bg-planner-burgundy-edge",
          isLight: false,
        };
    }
  };

  const selectedProduct =
    products.find((p) => p.id === selectedId) ?? products[0] ?? null;

  const orderedProducts =
    total > 0
      ? Array.from({ length: total }, (_, idx) => products[(startIndex + idx) % total])
      : [];

  return (
    <section
      id="shop"
      className="py-16 sm:py-24 bg-section-alt border-y border-line-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Store Column (Matches Mockup) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-surface border border-line-gold">
              <Sparkles className="w-3.5 h-3.5 text-ink-burgundy" aria-hidden="true" />
              <span className="text-[0.7rem] font-bold tracking-wider uppercase text-ink">
                {messages.shopier.liveBadge}
              </span>
            </div>

            <p className="text-xs font-bold tracking-[0.24em] uppercase text-ink-burgundy">
              {messages.shopier.eyebrow}
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl italic font-semibold text-ink">
              {messages.shopier.title}
            </h2>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {messages.shopier.description}
            </p>

            <div className="pt-2">
              <a
                href={storeData.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-line-strong bg-surface hover:bg-burgundy hover:text-on-dark hover:border-burgundy text-ink text-xs sm:text-sm font-semibold transition-colors theme-shadow-card"
              >
                <ShoppingBag className="w-4 h-4 text-ink-burgundy shrink-0" aria-hidden="true" />
                <span>{messages.shopier.storeCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Embossed Hardcover Book Carousel (Matches Mockup + Live Shopier Data) */}
          <div className="lg:col-span-8">
            {total === 0 ? (
              <div className="rounded-3xl bg-surface border border-line p-8 text-center space-y-4">
                <p className="text-sm text-ink-secondary">
                  {messages.shopier.emptyMessage}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative flex items-center gap-2 sm:gap-3">
                  {/* Previous Arrow */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={messages.a11y.previousProducts}
                    className="w-10 h-10 rounded-full bg-surface border border-line hover:border-line-strong text-ink flex items-center justify-center shrink-0 theme-shadow-card transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>

                  {/* Hardcover Planner Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 w-full">
                    {orderedProducts.map((product) => {
                      const copy = getProductCopy(product);
                      const cover = getCoverClasses(product.coverVariant);
                      const isActive = selectedProduct?.id === product.id;

                      return (
                        <div
                          key={product.id}
                          className={`group relative rounded-r-2xl rounded-l-md border-2 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between min-h-[255px] p-4 pl-5 theme-shadow-card ${
                            cover.surface
                          } ${isActive ? "ring-2 ring-gold" : ""}`}
                        >
                          {/* Book Spine Crease */}
                          <span
                            className={`absolute inset-y-0 left-0 w-2.5 rounded-l-sm ${cover.spine}`}
                            aria-hidden="true"
                          />

                          {/* Top Academy Crest Stamp */}
                          <button
                            type="button"
                            onClick={() => setSelectedId(product.id)}
                            className="text-center space-y-2 w-full cursor-pointer focus:outline-none"
                          >
                            <div className="pt-1">
                              <p
                                className={`font-serif text-[0.68rem] tracking-[0.22em] font-semibold ${
                                  cover.isLight ? "text-ink-burgundy" : "text-gold"
                                }`}
                              >
                                {messages.shopier.bookHeader}
                              </p>
                              <p className="text-[0.52rem] tracking-[0.26em] opacity-75 uppercase">
                                {messages.shopier.bookSubheader}
                              </p>
                            </div>

                            <div className="pt-2 space-y-1">
                              <h3 className="font-serif text-xl font-bold tracking-wide leading-tight">
                                {copy.examTag}
                              </h3>
                              <p className="text-xs leading-snug opacity-90 font-medium min-h-[2.2rem] flex items-center justify-center">
                                {copy.shortTitle}
                              </p>
                            </div>
                          </button>

                          {/* Bottom Icon + Live Price + Direct Shopier Link */}
                          <div className="pt-3 space-y-2.5 text-center">
                            <div className="flex justify-center">
                              {renderPlannerIcon(product.iconVariant, cover.isLight)}
                            </div>

                            {product.priceFormatted && (
                              <p
                                className={`text-xs font-bold tracking-wide ${
                                  cover.isLight ? "text-ink-burgundy" : "text-gold"
                                }`}
                              >
                                {product.priceFormatted}
                              </p>
                            )}

                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`w-full inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-full text-[0.68rem] font-semibold border transition-colors ${
                                cover.isLight
                                  ? "border-line-strong bg-surface text-ink hover:bg-burgundy hover:text-on-dark"
                                  : "border-line-gold bg-header-glass text-on-dark hover:bg-gold hover:text-on-gold"
                              }`}
                            >
                              <span>{messages.shopier.viewProduct}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Next Arrow */}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={messages.a11y.nextProducts}
                    className="w-10 h-10 rounded-full bg-surface border border-line hover:border-line-strong text-ink flex items-center justify-center shrink-0 theme-shadow-card transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center justify-center gap-2">
                  {products.map((p, idx) => {
                    const isDotActive = idx === startIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setStartIndex(idx);
                          setSelectedId(p.id);
                        }}
                        aria-label={`${messages.a11y.goToSlide} ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          isDotActive
                            ? "w-6 bg-burgundy"
                            : "w-2.5 bg-line-strong hover:bg-ink-muted"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selected Live Product Spotlight Strip */}
        {selectedProduct && (
          <div className="rounded-3xl bg-surface border border-line theme-card-border p-6 sm:p-7 theme-shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-burgundy-soft text-ink-burgundy text-xs font-bold">
                  {getProductCopy(selectedProduct).categoryLabel}
                </span>
                {selectedProduct.isDigital && (
                  <span className="px-3 py-1 rounded-full bg-gold-surface text-ink text-xs font-semibold">
                    {messages.shopier.digitalProduct}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-forest-soft text-ink text-xs font-semibold">
                  {selectedProduct.inStock
                    ? messages.shopier.inStock
                    : messages.shopier.outOfStock}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink">
                {getProductCopy(selectedProduct).examTag} —{" "}
                {getProductCopy(selectedProduct).shortTitle}
              </h3>

              {getProductCopy(selectedProduct).description && (
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {getProductCopy(selectedProduct).description}
                </p>
              )}
            </div>

            <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
              {selectedProduct.priceFormatted && (
                <div className="text-left md:text-right">
                  <p className="text-xs uppercase tracking-wider text-ink-muted">
                    {messages.shopier.priceLabel}
                  </p>
                  <p className="font-serif text-2xl font-bold text-ink-burgundy">
                    {selectedProduct.priceFormatted}
                  </p>
                </div>
              )}

              <a
                href={selectedProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy hover:bg-burgundy-hover text-on-dark text-sm font-semibold transition-colors"
              >
                <span>{messages.shopier.viewProduct}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
