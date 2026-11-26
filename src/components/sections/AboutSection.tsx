"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Layers, Trophy, UserCheck, Users } from "lucide-react";
import { useI18n } from "@/context/I18nContext";

interface AboutSectionProps {
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function AboutSection({ onOpenConsultation }: AboutSectionProps) {
  const { messages } = useI18n();

  const renderPillarIcon = (icon: string) => {
    const cls = "w-5 h-5 text-ink-brand shrink-0";
    switch (icon) {
      case "userCheck":
        return <UserCheck className={cls} aria-hidden="true" />;
      case "users":
        return <Users className={cls} aria-hidden="true" />;
      case "layers":
        return <Layers className={cls} aria-hidden="true" />;
      default:
        return <Trophy className={cls} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-section-alt border-y border-line-subtle relative overflow-hidden scroll-mt-20"
    >
      {/* Classical Architectural Line-Art Watermark (100% Theme Variable Stroke) */}
      <svg
        viewBox="0 0 360 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hidden lg:block absolute right-4 bottom-0 w-96 h-72 opacity-20 pointer-events-none"
      >
        <path
          d="M20 245H340M45 245V120L180 48L315 120V245M85 245V135H125V245M160 245V135H200V245M235 245V135H275V245M35 120H325M180 22V48"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Framed Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-sm sm:max-w-md p-2.5 rounded-[2rem] bg-surface border-2 border-line-gold theme-shadow-card">
              <div className="overflow-hidden rounded-[1.6rem]">
                <Image
                  src="/assets/images/zeynep-zenaida-tufan.jpg"
                  alt={messages.about.imageAlt}
                  width={670}
                  height={1024}
                  className="w-full h-[390px] sm:h-[450px] object-cover object-[50%_42%]"
                />
              </div>
            </div>
          </div>

          {/* Right Bio & Academic Pillars */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-[0.24em] uppercase text-ink-brand">
                {messages.about.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl italic font-semibold text-ink">
                {messages.about.name}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-ink-secondary">
                {messages.about.role}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              <p>{messages.about.bioPrimary}</p>
              <p>{messages.about.bioSecondary}</p>
            </div>

            {/* 4 Pillars + CTA Row */}
            <div className="pt-3 flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-t border-line-subtle">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {messages.about.pillars.map((pillar) => (
                  <div key={pillar.id} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center shrink-0">
                      {renderPillarIcon(pillar.icon)}
                    </div>
                    <span className="text-xs font-semibold text-ink leading-tight">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenConsultation(0)}
                className="self-start xl:self-auto shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand hover:bg-brand-hover text-on-dark text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{messages.about.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
