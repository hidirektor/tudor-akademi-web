"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";

interface PackagesSectionProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function PackagesSection({ onOpenConsultation }: PackagesSectionProps) {
  const { messages } = useI18n();

  return (
    <section id="packages" className="py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-14">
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
        </div>

        {/* Two Corporate Academic Cards Flanked by Laurels */}
        <div className="relative flex items-center gap-3">
          <div className="hidden xl:flex shrink-0" aria-hidden="true">
            <LaurelIcon side="left" className="w-12 h-28" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 w-full">
            {messages.packages.items.map((pkg, index) => {
              const isPrimary = pkg.theme === "primary";
              const imagePath = isPrimary
                ? "/assets/images/study-globe.jpg"
                : "/assets/images/campus-classic.jpg";

              return (
                <article
                  key={pkg.id}
                  className={`relative overflow-hidden rounded-3xl border border-line-gold theme-card-border theme-shadow-strong p-7 sm:p-9 flex flex-col justify-between min-h-[300px] ${
                    isPrimary ? "card-gradient-primary" : "card-gradient-secondary"
                  }`}
                >
                  {/* Right Atmospheric Editorial Image */}
                  <div className="absolute inset-y-0 right-0 w-1/2 hidden sm:block pointer-events-none">
                    <Image
                      src={imagePath}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 28vw"
                      className="object-cover opacity-50"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: isPrimary
                          ? "linear-gradient(90deg, var(--color-card-primary-start) 10%, transparent 90%)"
                          : "linear-gradient(90deg, var(--color-card-secondary-start) 10%, transparent 90%)",
                      }}
                    />
                  </div>

                  <div className="relative z-10 space-y-5 max-w-md">
                    <h3 className="font-serif text-2xl sm:text-3xl text-on-dark">
                      <span className="font-bold tracking-wide text-gold">{pkg.badge} </span>
                      <span className="italic font-normal">{pkg.title}</span>
                    </h3>

                    <ul className="space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-on-dark-secondary"
                        >
                          <Check
                            className="w-4 h-4 text-gold shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-on-dark-muted max-w-xs leading-relaxed">
                      {pkg.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation(index)}
                      className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line-gold bg-header-glass text-on-dark hover:bg-gold hover:text-on-gold text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>{pkg.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="hidden xl:flex shrink-0" aria-hidden="true">
            <LaurelIcon side="right" className="w-12 h-28" />
          </div>
        </div>
      </div>
    </section>
  );
}
