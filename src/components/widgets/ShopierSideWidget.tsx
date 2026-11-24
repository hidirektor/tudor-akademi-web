"use client";

import React from "react";
import { ExternalLink, ShoppingBag } from "lucide-react";
import { SHOPIER_STORE_URL } from "@/lib/constants";
import { useI18n } from "@/context/I18nContext";

export default function ShopierSideWidget() {
  const { messages } = useI18n();

  return (
    <a
      href={SHOPIER_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={messages.floating.shopierAria}
      title={messages.floating.shopierAria}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 group flex items-center gap-2.5 pl-2.5 pr-3 sm:pl-3 sm:pr-4 py-3 rounded-r-2xl bg-surface hover:bg-brand text-ink hover:text-on-dark border border-l-0 border-line-strong hover:border-brand theme-shadow-strong transition-all duration-200"
    >
      <span className="w-8 h-8 rounded-xl bg-brand group-hover:bg-gold text-on-dark group-hover:text-on-gold flex items-center justify-center shrink-0 transition-colors">
        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
      </span>

      <span className="hidden sm:flex flex-col leading-tight">
        <span className="text-xs font-bold tracking-wide">
          {messages.floating.shopierTitle}
        </span>
        <span className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-gold-ink group-hover:text-gold-light mt-0.5 transition-colors">
          <span>{messages.floating.shopierAction}</span>
          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
