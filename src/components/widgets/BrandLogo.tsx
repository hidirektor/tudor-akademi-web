"use client";

import React from "react";
import { useI18n } from "@/context/I18nContext";

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  const { messages } = useI18n();

  return (
    <span className="inline-flex items-center gap-3 select-none" aria-label={messages.brand.logoAlt}>
      <svg
        viewBox="0 0 72 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "w-10 h-10 shrink-0" : "w-12 h-12 shrink-0"}
        aria-hidden="true"
      >
        {/* Left Laurel Wreath */}
        <path
          d="M32 61C20 55 12 43 12 28C12 18 16 10 22 5"
          stroke="var(--color-accent-gold)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M13 43C8 41 5 36 5 31C9 32 13 36 13 43Z" fill="var(--color-accent-gold)" />
        <path d="M12 31C7 28 5 23 6 18C10 19 13 24 12 31Z" fill="var(--color-accent-gold)" />
        <path d="M15 20C11 16 10 11 12 6C16 8 17 14 15 20Z" fill="var(--color-accent-gold)" />
        <path d="M18 52C12 51 8 47 7 42C12 42 16 46 18 52Z" fill="var(--color-accent-gold)" />
        <path d="M25 58C19 58 14 55 12 50C17 50 22 53 25 58Z" fill="var(--color-accent-gold)" />

        {/* Right Laurel Wreath */}
        <path
          d="M40 61C52 55 60 43 60 28C60 18 56 10 50 5"
          stroke="var(--color-accent-gold)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M59 43C64 41 67 36 67 31C63 32 59 36 59 43Z" fill="var(--color-accent-gold)" />
        <path d="M60 31C65 28 67 23 66 18C62 19 59 24 60 31Z" fill="var(--color-accent-gold)" />
        <path d="M57 20C61 16 62 11 60 6C56 8 55 14 57 20Z" fill="var(--color-accent-gold)" />
        <path d="M54 52C60 51 64 47 65 42C60 42 56 46 54 52Z" fill="var(--color-accent-gold)" />
        <path d="M47 58C53 58 58 55 60 50C55 50 50 53 47 58Z" fill="var(--color-accent-gold)" />

        {/* Crossed Stems */}
        <path
          d="M28 64L43 57M44 64L29 57"
          stroke="var(--color-accent-gold)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Crest Shield */}
        <path
          d="M22 14C27 14 32 12.5 36 10C40 12.5 45 14 50 14V31C50 41.5 43.5 48.5 36 53C28.5 48.5 22 41.5 22 31V14Z"
          stroke="var(--color-accent-gold)"
          strokeWidth="2"
          fill="var(--color-crest-fill)"
        />

        {/* Monogram T */}
        <text
          x="36"
          y="39"
          textAnchor="middle"
          fill="var(--color-accent-gold)"
          className="font-serif font-bold"
          fontSize="24"
        >
          {messages.brand.monogram}
        </text>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.12em] text-ink font-semibold ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          {messages.brand.name}
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="h-px w-3 bg-gold" aria-hidden="true" />
          <span className="text-[0.62rem] sm:text-[0.68rem] tracking-[0.28em] font-semibold text-gold-ink uppercase">
            {messages.brand.subtitle}
          </span>
          <span className="h-px w-3 bg-gold" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
