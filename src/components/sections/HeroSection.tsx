"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  GraduationCap,
  Heart,
  PlayCircle,
  Target,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";

interface HeroSectionProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function HeroSection({ onOpenConsultation }: HeroSectionProps) {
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
    <section id="home" className="relative">
      {/* Full-Viewport Executive Hero Stage (Adapts to Light & Dark Mode) */}
      <div className="hero-atmosphere relative overflow-hidden min-h-[calc(100svh-5rem)] flex flex-col justify-between border-b border-line transition-colors">
        {/* Main Centered Hero Content */}
        <div className="flex-1 flex items-center py-8 sm:py-10 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.24em] uppercase font-bold text-gold-ink">
                  {messages.hero.eyebrow}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] text-ink font-medium">
                  <span className="block">{messages.hero.titleLine1}</span>
                  <span className="block italic gold-gradient-text mt-1.5">
                    {messages.hero.titleHighlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed">
                  {messages.hero.description}
                </p>

                {/* CTA Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(0)}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full gold-cta-surface font-semibold text-sm sm:text-base theme-shadow-strong hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{messages.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href="#packages"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-line-strong bg-surface text-ink hover:border-brand hover:text-ink-brand font-medium text-sm sm:text-base theme-shadow-card transition-colors"
                  >
                    <PlayCircle className="w-4 h-4 text-ink-brand shrink-0" aria-hidden="true" />
                    <span>{messages.hero.secondaryCta}</span>
                  </a>
                </div>

                {/* Trust Checkmarks */}
                <ul className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-ink-secondary font-medium">
                  {messages.hero.trustItems.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold-ink shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Visual Stage */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden border border-line-strong theme-card-border theme-shadow-strong bg-surface p-2">
                  <div className="relative rounded-2xl overflow-hidden">
                    <Image
                      src="/assets/images/hero-study.jpg"
                      alt={messages.hero.imageAlt}
                      width={1200}
                      height={900}
                      priority
                      className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover object-center"
                    />

                    {/* Stacked LGS / YKS Corporate Emblem (Bottom Left) */}
                    <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex flex-col gap-1.5">
                      <div className="px-5 py-1.5 rounded-md card-gradient-primary border border-line-gold text-center theme-shadow-card">
                        <span className="font-serif text-sm sm:text-base tracking-[0.2em] font-semibold text-gold">
                          {messages.hero.bookTop}
                        </span>
                      </div>
                      <div className="px-5 py-1.5 rounded-md card-gradient-primary border border-line-gold text-center theme-shadow-card translate-x-2">
                        <span className="font-serif text-sm sm:text-base tracking-[0.2em] font-semibold text-gold">
                          {messages.hero.bookBottom}
                        </span>
                      </div>
                    </div>

                    {/* Founder Calligraphic Signature Overlay (Bottom Right — adapts to Light/Dark) */}
                    <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 text-right bg-header-glass backdrop-blur-md px-4 py-2.5 rounded-2xl border border-line theme-shadow-card">
                      <p className="font-script text-2xl sm:text-3xl text-ink-brand leading-none">
                        {messages.hero.founderName}
                      </p>
                      <p className="text-[0.7rem] sm:text-xs text-ink-secondary font-medium tracking-wide mt-1">
                        {messages.hero.founderRole}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Animated Mouse Scroll Indicator */}
        <div className="pb-6 pt-2 flex justify-center relative z-10">
          <a
            href="#highlights"
            className="group inline-flex flex-col items-center gap-2 text-ink-muted hover:text-ink-brand transition-colors"
          >
            <span className="w-6 h-10 rounded-full border-2 border-line-strong group-hover:border-brand bg-surface flex justify-center pt-2 transition-colors">
              <span
                className="w-1.5 h-2.5 rounded-full bg-ink-brand hero-mouse-wheel"
                aria-hidden="true"
              />
            </span>
            <span className="inline-flex items-center gap-1 text-[0.68rem] font-semibold tracking-[0.2em] uppercase">
              <span>{messages.hero.scrollLabel}</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* 4-Column Academic Value Proposition Bar (Target of Mouse Scroll) */}
      <div
        id="highlights"
        className="bg-section-alt border-b border-line-subtle py-12 sm:py-14 scroll-mt-20 transition-colors"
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
      </div>
    </section>
  );
}
