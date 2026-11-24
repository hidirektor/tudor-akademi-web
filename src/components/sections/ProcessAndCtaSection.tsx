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
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {messages.process.steps.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-surface border border-line theme-card-border p-5 text-center space-y-3 theme-shadow-card"
                >
                  <div className="mx-auto w-12 h-12 rounded-full bg-brand-soft border border-line-subtle flex items-center justify-center">
                    {renderStepIcon(item.icon)}
                  </div>
                  <h3 className="font-serif text-base font-bold text-ink">
                    {item.step}
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>

                  {idx < messages.process.steps.length - 1 && (
                    <ChevronRight
                      className="hidden xl:block w-5 h-5 text-ink-muted absolute -right-4 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Corporate Academic CTA Banner (Adapts to Light & Dark Mode) */}
      <section
        id="contact"
        className="cta-atmosphere relative overflow-hidden border-t border-line scroll-mt-20 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Stacked LGS / YKS Emblem */}
            <div className="hidden lg:flex lg:col-span-3 flex-col items-start gap-2">
              <div className="px-7 py-2.5 rounded-lg card-gradient-primary border border-line-gold theme-shadow-card">
                <span className="font-serif text-lg tracking-[0.24em] font-semibold text-gold">
                  {messages.hero.bookTop}
                </span>
              </div>
              <div className="px-8 py-2.5 rounded-lg card-gradient-primary border border-line-gold theme-shadow-card translate-x-3">
                <span className="font-serif text-lg tracking-[0.24em] font-semibold text-gold">
                  {messages.hero.bookBottom}
                </span>
              </div>
            </div>

            {/* Center Call to Action */}
            <div className="lg:col-span-6 text-center space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] italic text-ink font-medium">
                {messages.ctaBanner.title}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary max-w-xl mx-auto leading-relaxed">
                {messages.ctaBanner.description}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenConsultation(0)}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand hover:bg-brand-hover text-on-dark font-semibold text-sm sm:text-base theme-shadow-strong transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  <span>{messages.ctaBanner.button}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Antique Terrestrial Globe Card */}
            <div className="hidden lg:flex lg:col-span-3 justify-end">
              <div className="w-52 h-36 rounded-2xl overflow-hidden border border-line-strong bg-surface p-1.5 theme-shadow-card">
                <Image
                  src="/assets/images/study-globe.jpg"
                  alt={messages.ctaBanner.imageAlt}
                  width={420}
                  height={280}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
