"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/context/I18nContext";

export default function ScrollToTopButton() {
  const { messages } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={messages.floating.scrollToTopAria}
      className={`group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-surface hover:bg-brand text-ink hover:text-on-dark border border-line-strong hover:border-brand theme-shadow-strong text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-4 h-4 text-ink-brand group-hover:text-on-dark shrink-0" aria-hidden="true" />
      <span>{messages.floating.scrollToTop}</span>
    </button>
  );
}
