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
        <div className="rounded-3xl bg-surface border border-line theme-card-border theme-shadow-card px-6 py-7 sm:px-8 sm:py-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-line-subtle">
            {messages.valueBar.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center px-4 space-y-2.5"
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
