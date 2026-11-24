"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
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
    const common = "w-7 h-7 text-ink-burgundy";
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
      {/* Main Dark-Academia Hero Stage */}
      <div className="hero-atmosphere relative overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32 border-b border-line-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.24em] uppercase font-semibold text-gold">
                {messages.hero.eyebrow}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-on-dark font-medium">
                <span className="block">{messages.hero.titleLine1}</span>
                <span className="block italic gold-gradient-text mt-1">
                  {messages.hero.titleHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-on-dark-secondary max-w-xl leading-relaxed">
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
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-line-gold bg-header-bg text-on-dark hover:border-gold hover:text-gold font-medium text-sm sm:text-base transition-colors"
                >
                  <PlayCircle className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{messages.hero.secondaryCta}</span>
                </a>
              </div>

              {/* Trust Checkmarks */}
              <ul className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-on-dark-secondary">
                {messages.hero.trustItems.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Stage */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-line-gold theme-shadow-strong bg-hero-bg">
                <Image
                  src="/assets/images/hero-study.jpg"
                  alt={messages.hero.imageAlt}
                  width={1200}
                  height={900}
                  priority
                  className="w-full h-[340px] sm:h-[420px] lg:h-[450px] object-cover object-center"
                />

                {/* Subtle bottom gradient for calligraphic signature legibility */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, var(--color-bg-hero) 0%, transparent 48%)",
                  }}
                  aria-hidden="true"
                />

                {/* Stacked LGS / YKS Leather Spine Emblem (Bottom Left) */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex flex-col gap-1.5">
                  <div className="px-5 py-1.5 rounded-md card-gradient-burgundy border border-line-gold text-center theme-shadow-card">
                    <span className="font-serif text-sm sm:text-base tracking-[0.2em] font-semibold text-gold">
                      {messages.hero.bookTop}
                    </span>
                  </div>
                  <div className="px-5 py-1.5 rounded-md card-gradient-burgundy border border-line-gold text-center theme-shadow-card translate-x-2">
                    <span className="font-serif text-sm sm:text-base tracking-[0.2em] font-semibold text-gold">
                      {messages.hero.bookBottom}
                    </span>
                  </div>
                </div>

                {/* Founder Calligraphic Signature Overlay (Bottom Right) */}
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 text-right bg-header-glass backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-line-gold">
                  <p className="font-script text-2xl sm:text-3xl text-gold leading-none">
                    {messages.hero.founderName}
                  </p>
                  <p className="text-[0.7rem] sm:text-xs text-on-dark-secondary tracking-wide mt-1">
                    {messages.hero.founderRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column Academic Value Proposition Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 relative z-20">
        <div className="rounded-3xl bg-surface border border-line theme-card-border theme-shadow-card px-6 py-7 sm:px-8 sm:py-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-line-subtle">
            {messages.valueBar.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center px-4 space-y-2.5"
              >
                <div className="w-12 h-12 rounded-2xl bg-burgundy-soft border border-line-subtle flex items-center justify-center">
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
