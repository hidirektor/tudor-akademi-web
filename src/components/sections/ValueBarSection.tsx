"use client";

import React from "react";
import { BarChart3, GraduationCap, Heart, Target } from "lucide-react";
import { useI18n } from "@/context/I18nContext";

export default function ValueBarSection() {
  const { messages } = useI18n();

  const renderValueIcon = (icon: string) => {
    const common = "w-7 h-7 text-ink-brand";
    switch (icon) {
      case "graduation":
        return <GraduationCap className={common} aria-hidden="true" />;
      case "target":
        return <Target className={common} aria-hidden="true" />;
      case "chart":
        return <BarChart3 className={common} aria-hidden="true" />;
      default:
        return <Heart className={common} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="highlights"
      className="bg-canvas pb-16 sm:pb-24 scroll-mt-20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-surface border border-line theme-card-border theme-shadow-card px-4 py-6 sm:px-8 sm:py-9">
          <div className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[46%] snap-x snap-mandatory scroll-px-2 gap-3.5 overflow-x-auto overscroll-x-contain px-1 pb-1 motion-safe:scroll-smooth lg:grid-flow-row lg:grid-cols-4 lg:auto-cols-auto lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0 lg:divide-x lg:divide-line-subtle">
            {messages.valueBar.items.map((item) => (
              <div
                key={item.id}
                className="snap-start min-w-0 flex flex-col items-center text-center px-4 py-5 rounded-2xl bg-section-alt/60 border border-line-subtle space-y-2.5 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-line-subtle flex items-center justify-center">
                  {renderValueIcon(item.icon)}
                </div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-ink">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
