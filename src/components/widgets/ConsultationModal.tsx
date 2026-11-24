"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Mail, MessageCircle, X } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL } from "@/lib/shopier";

interface ConsultationModalProps {
  isOpen: boolean;
  defaultProgramIndex: number;
  onClose: () => void;
}

export default function ConsultationModal({
  isOpen,
  defaultProgramIndex,
  onClose,
}: ConsultationModalProps) {
  const { messages } = useI18n();
  const [selectedIdx, setSelectedIdx] = useState(defaultProgramIndex);
  const [note, setNote] = useState("");

  useEffect(() => {
    setSelectedIdx(defaultProgramIndex);
  }, [defaultProgramIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedProgram =
    messages.modal.programOptions[selectedIdx] ??
    messages.modal.programOptions[0];

  const composedMessage = [
    messages.modal.whatsappGreeting,
    `${messages.modal.programPrefix}: ${selectedProgram}`,
    note.trim() ? `${messages.modal.notePrefix}: ${note.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" — ");

  const whatsappHref = `https://wa.me/905380613961?text=${encodeURIComponent(
    composedMessage,
  )}`;
  const mailHref = `mailto:${messages.footer.columns.contact.email}?subject=${encodeURIComponent(
    selectedProgram,
  )}&body=${encodeURIComponent(composedMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-surface border border-line-strong theme-card-border p-6 sm:p-8 theme-shadow-strong space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-ink-burgundy">
              {messages.modal.eyebrow}
            </p>
            <h2
              id="consultation-modal-title"
              className="font-serif text-2xl font-bold text-ink"
            >
              {messages.modal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={messages.a11y.closeModal}
            className="p-2 rounded-full border border-line text-ink-secondary hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed">
          {messages.modal.description}
        </p>

        {/* Program Selection */}
        <div className="space-y-2">
          <label
            htmlFor="program-select"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            {messages.modal.selectProgramLabel}
          </label>
          <select
            id="program-select"
            value={selectedIdx}
            onChange={(e) => setSelectedIdx(Number(e.target.value))}
            className="w-full rounded-xl bg-elevated border border-line px-4 py-3 text-sm font-medium text-ink"
          >
            {messages.modal.programOptions.map((opt, i) => (
              <option key={opt} value={i}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Optional Student Note */}
        <div className="space-y-2">
          <label
            htmlFor="student-note"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            {messages.modal.studentNoteLabel}
          </label>
          <textarea
            id="student-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={messages.modal.studentNotePlaceholder}
            className="w-full rounded-xl bg-elevated border border-line px-4 py-3 text-sm text-ink placeholder:text-ink-muted resize-none"
          />
        </div>

        {/* Direct Contact & Store Actions */}
        <div className="space-y-2.5 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full gold-cta-surface font-semibold text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{messages.modal.whatsappCta}</span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={mailHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-line-strong bg-elevated hover:bg-burgundy hover:text-on-dark text-ink text-xs font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{messages.modal.emailCta}</span>
            </a>

            <a
              href={SHOPIER_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-line-strong bg-elevated hover:bg-burgundy hover:text-on-dark text-ink text-xs font-semibold transition-colors"
            >
              <span>{messages.modal.shopierCta}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
