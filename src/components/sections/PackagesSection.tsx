"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL } from "@/lib/constants";
import type { ShopierStoreData } from "@/types";

interface PackagesSectionProps {
  storeData: ShopierStoreData;
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function PackagesSection({
  storeData,
  onOpenConsultation,
}: PackagesSectionProps) {
  const { messages } = useI18n();

  return (
    <section id="packages" className="py-16 sm:py-24 bg-canvas scroll-mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-ink-brand">
            {messages.packages.eyebrow}
          </p>
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-16 bg-line-strong" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-medium">
              <span>{messages.packages.titlePrefix} </span>
              <span className="italic text-ink-brand">{messages.packages.titleAccent}</span>
            </h2>
            <span className="hidden sm:block h-px w-16 bg-line-strong" aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl mx-auto">
            {messages.packages.subtitle}
          </p>
        </div>

        {/* Two Executive Academic Cards Flanked by Laurels */}
        <div className="relative flex items-center gap-4">
          <div className="hidden xl:flex shrink-0" aria-hidden="true">
            <LaurelIcon side="left" className="w-12 h-32" />
          </div>

          <div className="grid grid-flow-col auto-cols-[88%] sm:auto-cols-[75%] snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overscroll-x-contain -mx-1 px-1 py-2 motion-safe:scroll-smooth lg:grid-flow-row lg:grid-cols-2 lg:auto-cols-auto lg:gap-8 lg:overflow-visible lg:mx-0 lg:px-0 lg:py-0 w-full">
            {messages.packages.items.map((pkg, index) => {
              const isPrimary = pkg.theme === "primary";
              const imagePath = isPrimary
                ? "/assets/images/study-globe.jpg"
                : "/assets/images/campus-classic.jpg";

              const matchedShopier = storeData.products.find(
                (p) => p.id === pkg.shopierId,
              );
              const shopierUrl = matchedShopier
                ? matchedShopier.url
                : SHOPIER_STORE_URL;
              const shopierPrice = matchedShopier
                ? matchedShopier.priceFormatted
                : "";

              const HeaderIcon = isPrimary ? BookOpen : GraduationCap;

              return (
                <article
                  key={pkg.id}
                  className="group snap-start min-w-0 rounded-[2rem] bg-surface border border-line hover:border-line-gold theme-card-border theme-shadow-strong overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Seamless Panoramic Visual Header */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden">
                    <Image
                      src={imagePath}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Smooth Seamless Atmospheric Scrim (Zero Vertical Seam) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: isPrimary
                          ? "linear-gradient(180deg, transparent 0%, var(--color-card-primary-end) 96%), linear-gradient(120deg, var(--color-card-primary-start) 0%, transparent 72%)"
                          : "linear-gradient(180deg, transparent 0%, var(--color-card-secondary-end) 96%), linear-gradient(120deg, var(--color-card-secondary-start) 0%, transparent 72%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Header Content Overlay */}
                    <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between">
                      {/* Top Badges Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-workspace-rail text-on-dark border border-line-on-dark text-[0.66rem] font-bold tracking-[0.14em] uppercase">
                          {pkg.audienceTag}
                        </span>

                        {shopierPrice && (
                          <span className="inline-flex items-baseline gap-1 px-3 py-1 rounded-full gold-cta-surface text-xs font-bold theme-shadow-card">
                            <span>{shopierPrice}</span>
                            <span className="text-[0.65rem] font-semibold opacity-85">
                              {messages.packages.monthlyTag}
                            </span>
                          </span>
                        )}
                      </div>

                      {/* Bottom Title & Crest Icon */}
                      <div className="flex items-center gap-3.5">
                        <span className="w-11 h-11 rounded-2xl bg-workspace-rail border border-line-gold text-gold flex items-center justify-center shrink-0 theme-shadow-card">
                          <HeaderIcon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl text-on-dark leading-tight">
                          <span className="font-bold tracking-wide text-gold">
                            {pkg.badge}{" "}
                          </span>
                          <span className="italic font-normal">{pkg.title}</span>
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Structured Card Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 bg-surface">
                    <div className="space-y-5">
                      {/* 3-Column Program Cadence Metrics */}
                      <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-section-alt border border-line-subtle text-center">
                        {pkg.metrics.map((metric) => (
                          <div key={metric.label} className="px-1">
                            <p className="font-serif text-sm sm:text-base font-bold text-ink-brand leading-tight">
                              {metric.value}
                            </p>
                            <p className="text-[0.68rem] text-ink-muted mt-0.5 leading-tight">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Executive Summary */}
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {pkg.summary}
                      </p>

                      {/* 2x2 Feature Pills */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-section-alt border border-line-subtle text-xs sm:text-sm font-medium text-ink"
                          >
                            <span className="w-5 h-5 rounded-full bg-brand text-on-dark flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" aria-hidden="true" />
                            </span>
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dual-Action Footer */}
                    <div className="pt-5 border-t border-line-subtle flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(index)}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-brand hover:bg-brand-hover text-on-dark text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>{pkg.cta}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>

                      <a
                        href={shopierUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl gold-cta-surface text-xs sm:text-sm font-bold hover:opacity-95 transition-opacity"
                      >
                        <span>{messages.packages.shopierCta}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="hidden xl:flex shrink-0" aria-hidden="true">
            <LaurelIcon side="right" className="w-12 h-32" />
          </div>
        </div>
      </div>
    </section>
  );
}
