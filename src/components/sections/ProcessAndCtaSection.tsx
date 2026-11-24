"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  ChevronRight,
  ListChecks,
  Target,
} from "lucide-react";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";

interface ProcessAndCtaProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function ProcessAndCtaSection({
  onOpenConsultation,
}: ProcessAndCtaProps) {
  const { messages } = useI18n();

  const renderStepIcon = (icon: string) => {
    const cls = "w-6 h-6 text-ink-brand";
    switch (icon) {
      case "calendar":
        return <Calendar className={cls} aria-hidden="true" />;
      case "list":
        return <ListChecks className={cls} aria-hidden="true" />;
      case "chart":
        return <BarChart3 className={cls} aria-hidden="true" />;
      default:
        return <Target className={cls} aria-hidden="true" />;
    }
  };

  return (
    <>
      {/* How We Work Process Section */}
      <section id="process" className="py-16 sm:py-24 bg-canvas scroll-mt-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-bold tracking-[0.24em] uppercase text-ink-brand">
                {messages.process.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl italic font-semibold text-ink">
                {messages.process.title}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {messages.process.description}
              </p>
            </div>

            {/* Right 4-Step Flow */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 [--process-gap:1.5rem] gap-(--process-gap)">
              {messages.process.steps.map((item, idx) => (
                <div key={item.step} className="relative">
                  <div className="h-full rounded-2xl bg-surface border border-line theme-card-border p-5 text-center space-y-3 theme-shadow-card">
                    <div className="mx-auto w-12 h-12 rounded-full bg-brand-soft border border-line-subtle flex items-center justify-center">
                      {renderStepIcon(item.icon)}
                    </div>
                    <h3 className="font-serif text-base font-bold text-ink">
                      {item.step}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {idx < messages.process.steps.length - 1 && (
                    <ChevronRight
                      className="pointer-events-none absolute top-1/2 left-[calc(100%+var(--process-gap)/2)] hidden size-5 -translate-x-1/2 -translate-y-1/2 text-ink-muted xl:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Panoramic Background Image Final CTA Banner (Adapts to Light & Dark Mode) */}
      <section
        id="contact"
        className="relative overflow-hidden border-t border-line scroll-mt-20 bg-cta-bg transition-colors"
      >
        {/* Full-Bleed Architectural Background Photograph */}
        <Image
          src="/assets/images/cta-banner-bg.jpg"
          alt={messages.ctaBanner.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Theme-Adaptive Atmospheric Overlay Scrim */}
        <div
          className="absolute inset-0 cta-atmosphere pointer-events-none"
          aria-hidden="true"
        />

        {/* Centered Executive Call to Action */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-10 text-center space-y-6">
          <div className="flex justify-center" aria-hidden="true">
            <LaurelIcon className="w-7 h-9" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl italic text-ink font-semibold leading-tight">
            {messages.ctaBanner.title}
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-ink-secondary max-w-2xl mx-auto leading-relaxed font-medium">
            {messages.ctaBanner.description}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenConsultation(0)}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand hover:bg-brand-hover text-on-dark font-semibold text-sm sm:text-base theme-shadow-strong transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
              <span>{messages.ctaBanner.button}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
