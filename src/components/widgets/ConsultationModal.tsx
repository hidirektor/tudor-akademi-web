"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  ExternalLink,
  GraduationCap,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sigma,
  X,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL, WHATSAPP_URL } from "@/lib/constants";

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
  const [roleIdx, setRoleIdx] = useState(0);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cards = messages.modal.programCards;
  const selectedCard = cards[selectedIdx] ?? cards[0];
  const selectedRole =
    messages.modal.applicantRoles[roleIdx] ?? messages.modal.applicantRoles[0];

  const composedMessage = [
    messages.modal.whatsappGreeting,
    `${messages.modal.programPrefix}: ${selectedCard.title}`,
    `${messages.modal.rolePrefix}: ${selectedRole}`,
    note.trim() ? `${messages.modal.notePrefix}: ${note.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" - ");

  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    composedMessage,
  )}`;
  const mailHref = `mailto:${messages.footer.columns.contact.email}?subject=${encodeURIComponent(
    selectedCard.title,
  )}&body=${encodeURIComponent(composedMessage)}`;

  const renderProgramIcon = (icon: string, isSelected: boolean) => {
    const cls = `w-4 h-4 shrink-0 ${
      isSelected ? "text-on-dark" : "text-ink-brand"
    }`;
    switch (icon) {
      case "graduation":
        return <GraduationCap className={cls} aria-hidden="true" />;
      case "compass":
        return <Compass className={cls} aria-hidden="true" />;
      case "sigma":
        return <Sigma className={cls} aria-hidden="true" />;
      default:
        return <BookOpen className={cls} aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-scrim backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-[2rem] bg-surface border border-line-strong theme-card-border theme-shadow-strong overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Column: Executive Mentor & Discovery Call Summary */}
        <aside className="lg:col-span-5 bg-workspace-rail text-on-dark p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {/* Top Discovery Pill */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full gold-cta-surface text-[0.65rem] font-bold tracking-[0.18em] uppercase">
                {messages.modal.sidebarBadge}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={messages.a11y.closeModal}
                className="lg:hidden p-1.5 rounded-xl border border-line-on-dark text-on-dark-secondary hover:text-on-dark cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Consultant Card */}
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-gold shrink-0">
                <Image
                  src="/assets/images/zeynep-zenaida-tufan.jpg"
                  alt={messages.about.imageAlt}
                  width={160}
                  height={160}
                  className="w-full h-full object-cover object-[32%_36%]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold text-on-dark truncate">
                  {messages.about.name}
                </p>
                <p className="text-xs text-gold-light font-medium truncate">
                  {messages.about.role}
                </p>
              </div>
            </div>

            {/* Duration Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line-on-dark bg-planner-navy-edge text-xs font-medium text-on-dark">
              <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>{messages.modal.sidebarDuration}</span>
            </div>

            {/* Session Deliverables */}
            <ul className="space-y-2.5 pt-1">
              {messages.modal.sidebarPerks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2.5 text-xs sm:text-[0.8rem] text-on-dark-secondary leading-snug"
                >
                  <span className="w-4 h-4 rounded-full bg-gold text-on-gold flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Contact & Reassurance */}
          <div className="pt-5 border-t border-line-on-dark space-y-2.5 text-xs text-on-dark-secondary">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{messages.footer.columns.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span className="text-[0.72rem] text-on-dark-muted leading-snug">
                {messages.modal.sidebarFootnote}
              </span>
            </div>
          </div>
        </aside>

        {/* Right Column: Interactive Program & Profile Booking Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-surface">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[0.68rem] font-bold tracking-[0.22em] uppercase text-ink-brand">
                {messages.modal.eyebrow}
              </p>
              <h2
                id="consultation-modal-title"
                className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug"
              >
                {messages.modal.title}
              </h2>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {messages.modal.description}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={messages.a11y.closeModal}
              className="hidden lg:inline-flex p-2 rounded-xl border border-line text-ink-secondary hover:text-ink hover:border-line-strong transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 1. Custom 2x2 Program Card Grid (Replaces Native Select) */}
          <div className="space-y-2">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
              {messages.modal.selectProgramLabel}
            </p>
            <div
              role="radiogroup"
              aria-label={messages.modal.selectProgramLabel}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            >
              {cards.map((card, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={card.title}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`group relative rounded-2xl p-3 border text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? "border-brand bg-brand-soft theme-shadow-card"
                        : "border-line bg-section-alt hover:border-line-strong"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-brand text-on-dark"
                          : "bg-surface border border-line text-ink-brand"
                      }`}
                    >
                      {renderProgramIcon(card.icon, isSelected)}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-ink truncate">
                        {card.title}
                      </span>
                      <span className="block text-[0.68rem] text-ink-muted truncate mt-0.5">
                        {card.subtitle}
                      </span>
                    </span>

                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-brand text-on-dark flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Applicant Profile Segmented Chips */}
          <div className="space-y-2">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
              {messages.modal.applicantRoleLabel}
            </p>
            <div
              role="radiogroup"
              aria-label={messages.modal.applicantRoleLabel}
              className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-section-alt border border-line-subtle"
            >
              {messages.modal.applicantRoles.map((roleLabel, idx) => {
                const isRoleSelected = idx === roleIdx;
                return (
                  <button
                    key={roleLabel}
                    type="button"
                    role="radio"
                    aria-checked={isRoleSelected}
                    onClick={() => setRoleIdx(idx)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer truncate ${
                      isRoleSelected
                        ? "bg-brand text-on-dark theme-shadow-card"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {roleLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Brief Note Textarea */}
          <div className="space-y-1.5">
            <label
              htmlFor="student-note"
              className="block text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-muted"
            >
              {messages.modal.studentNoteLabel}
            </label>
            <textarea
              id="student-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={messages.modal.studentNotePlaceholder}
              className="w-full rounded-2xl bg-section-alt border border-line px-4 py-2.5 text-xs sm:text-sm text-ink placeholder:text-ink-muted resize-none transition-colors focus:bg-surface"
            />
          </div>

          {/* 4. Actions */}
          <div className="space-y-2.5 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl gold-cta-surface font-bold text-xs sm:text-sm theme-shadow-card hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{messages.modal.whatsappCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={mailHref}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-line-strong bg-section-alt hover:bg-brand hover:text-on-dark hover:border-brand text-ink text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{messages.modal.emailCta}</span>
              </a>

              <a
                href={SHOPIER_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-line-strong bg-section-alt hover:bg-brand hover:text-on-dark hover:border-brand text-ink text-xs font-semibold transition-colors"
              >
                <span className="truncate">{messages.modal.shopierCta}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
