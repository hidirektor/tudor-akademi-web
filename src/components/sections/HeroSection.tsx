"use client";

import React, { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Sigma,
  Star,
} from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL } from "@/lib/constants";
import type { ShopierStoreData } from "@/types";

interface HeroSectionProps {
  storeData: ShopierStoreData;
  onOpenConsultation: (defaultProgramIndex?: number) => void;
}

export default function HeroSection({
  storeData,
  onOpenConsultation,
}: HeroSectionProps) {
  const { messages } = useI18n();
  const ws = messages.heroWorkspace;

  const [activeProgramIdx, setActiveProgramIdx] = useState(0);
  const [activeQuickViewIdx, setActiveQuickViewIdx] = useState(0);
  const [openFolderIdx, setOpenFolderIdx] = useState(0);

  const activeProgram = ws.programs[activeProgramIdx] ?? ws.programs[0];
  const RAIL_TOP_OFFSET = 28;
  const RAIL_ITEM_HEIGHT = 76;

  const matchedShopierProduct = storeData.products.find(
    (item) => item.id === activeProgram.shopierId,
  );
  const activeProductUrl = matchedShopierProduct
    ? matchedShopierProduct.url
    : SHOPIER_STORE_URL;
  const activeProductPrice = matchedShopierProduct
    ? matchedShopierProduct.priceFormatted
    : "";

  const handleSelectProgram = (index: number) => {
    setActiveProgramIdx(index);
    setOpenFolderIdx(0);
  };

  const renderProgramIcon = (icon: string, className: string) => {
    switch (icon) {
      case "graduation":
        return <GraduationCap className={className} aria-hidden="true" />;
      case "compass":
        return <Compass className={className} aria-hidden="true" />;
      case "book":
        return <BookOpen className={className} aria-hidden="true" />;
      case "calculator":
        return <Calculator className={className} aria-hidden="true" />;
      default:
        return <Sigma className={className} aria-hidden="true" />;
    }
  };

  const quickViewIcons = [FileText, Star, BarChart3, CheckSquare];

  return (
    <section id="home" className="relative scroll-mt-20">
      {/* Full-Bleed 100% Width & Full-Viewport Height Workspace Hero */}
      <div className="relative w-full min-h-[calc(100svh-5rem)] lg:h-[calc(100svh-5rem)] flex flex-col border-b border-line bg-surface overflow-hidden">
        {/* Mobile / Tablet Top Program Switcher Rail (< lg) */}
        <div
          role="tablist"
          aria-label={ws.railProgramsAria}
          className="lg:hidden bg-workspace-rail px-3 py-2.5 flex items-center gap-1.5 overflow-x-auto shrink-0"
        >
          {ws.programs.map((prog, idx) => {
            const isSelected = idx === activeProgramIdx;
            return (
              <button
                key={prog.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectProgram(idx)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-workspace-sidebar text-ink-brand"
                    : "text-on-dark-secondary hover:text-on-dark"
                }`}
              >
                {renderProgramIcon(prog.icon, "w-4 h-4 shrink-0")}
                <span>{prog.railLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Width 4-Pane Desktop Workspace Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[96px_264px_minmax(0,1fr)_348px] xl:grid-cols-[106px_292px_minmax(0,1fr)_384px] 2xl:grid-cols-[114px_316px_minmax(0,1fr)_420px] min-h-0 w-full">
          {/* PANE 1: Sculpted Royal/Oxford Navy Sidebar Rail with Fixed-Slot Sliding Cutout */}
          <aside
            aria-label={ws.railProgramsAria}
            className="hidden lg:flex flex-col relative bg-workspace-sidebar h-full select-none min-h-0 overflow-hidden"
          >
            {/* Animated Sculpted Background Layer (Curves Glide Without Moving Icons) */}
            <div
              className="absolute inset-0 flex flex-col pointer-events-none"
              aria-hidden="true"
            >
              <div
                style={{
                  height: `${RAIL_TOP_OFFSET + activeProgramIdx * RAIL_ITEM_HEIGHT}px`,
                }}
                className="w-full shrink-0 bg-workspace-rail rounded-br-[28px] transition-[height] duration-300 ease-out"
              />
              <div
                style={{ height: `${RAIL_ITEM_HEIGHT}px` }}
                className="w-full shrink-0 bg-workspace-sidebar"
              />
              <div className="w-full flex-1 min-h-[28px] bg-workspace-rail rounded-tr-[28px]" />
            </div>

            {/* Static Fixed-Height Program Buttons (Identical Icon & Text Sizing) */}
            <div
              role="tablist"
              style={{ paddingTop: `${RAIL_TOP_OFFSET}px` }}
              className="relative z-10 flex flex-col w-full"
            >
              {ws.programs.map((prog, idx) => {
                const isSelected = idx === activeProgramIdx;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectProgram(idx)}
                    style={{ height: `${RAIL_ITEM_HEIGHT}px` }}
                    className={`group w-full shrink-0 flex flex-col items-center justify-center gap-1.5 px-2 text-center transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "text-ink-brand font-bold"
                        : "text-on-dark-secondary hover:text-on-dark font-medium"
                    }`}
                  >
                    {renderProgramIcon(
                      prog.icon,
                      `w-5 h-5 shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? "text-ink-brand"
                          : "text-on-dark-secondary group-hover:text-gold-light"
                      }`,
                    )}
                    <span className="text-xs leading-tight tracking-tight">
                      {prog.railLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* PANE 2: Secondary Curriculum Folder Sidebar (merges seamlessly with active tab on left) */}
          <aside className="hidden lg:flex flex-col bg-workspace-sidebar border-r border-line-subtle px-6 py-6 overflow-y-auto space-y-5 min-h-0">
            <div className="space-y-3.5">
              <h2 className="font-serif text-xl font-bold text-ink leading-snug">
                {activeProgram.sidebarTitle}
              </h2>

              {/* Mini Quick Filter Strip */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-surface border border-line-subtle">
                {[FolderOpen, Calendar, Search].map((IconComp, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveQuickViewIdx(i)}
                    aria-label={ws.quickViews[i]}
                    className={`py-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                      activeQuickViewIdx === i
                        ? "bg-brand-soft text-ink-brand"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Views */}
            <ul className="space-y-1">
              {ws.quickViews.map((viewLabel, idx) => {
                const ViewIcon = quickViewIcons[idx % quickViewIcons.length];
                const isViewActive = idx === activeQuickViewIdx;
                return (
                  <li key={viewLabel}>
                    <button
                      type="button"
                      onClick={() => setActiveQuickViewIdx(idx)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                        isViewActive
                          ? "bg-surface text-ink font-semibold theme-shadow-card border border-line-subtle"
                          : "text-ink-secondary hover:text-ink hover:bg-surface"
                      }`}
                    >
                      <ViewIcon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isViewActive ? "text-ink-brand" : "text-ink-muted"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{viewLabel}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Expandable Curriculum Folders */}
            <div className="pt-3 border-t border-line-subtle space-y-2.5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink-muted px-1">
                {ws.foldersHeading}
              </p>

              <div className="space-y-1.5">
                {activeProgram.folders.map((folder, fIdx) => {
                  const isOpen = openFolderIdx === fIdx;
                  return (
                    <div key={folder.name} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setOpenFolderIdx(isOpen ? -1 : fIdx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold text-ink hover:bg-surface transition-colors text-left cursor-pointer"
                      >
                        {isOpen ? (
                          <ChevronDown
                            className="w-3.5 h-3.5 text-ink-brand shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="w-3.5 h-3.5 text-ink-muted shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{folder.name}</span>
                      </button>

                      {isOpen && (
                        <ul className="pl-6 pr-1 space-y-1">
                          {folder.items.map((subItem) => (
                            <li
                              key={subItem}
                              className="text-[0.74rem] text-ink-secondary py-1 leading-snug border-l border-line pl-2.5"
                            >
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* PANE 3: Main Curriculum Document Spine */}
          <div className="bg-surface flex flex-col justify-between px-5 py-6 sm:px-8 lg:px-10 xl:px-14 overflow-y-auto min-h-0">
            <div className="space-y-6">
              {/* Top Breadcrumb & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line-subtle">
                <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted min-w-0">
                  <FileText
                    className="w-3.5 h-3.5 text-ink-brand shrink-0"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline truncate">
                    {ws.breadcrumbRoot}
                  </span>
                  <ChevronRight
                    className="hidden sm:inline w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{activeProgram.categoryCrumb}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-ink truncate">
                    {activeProgram.docCrumb}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={activeProductUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line-strong bg-surface hover:border-brand text-ink text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-ink-brand" aria-hidden="true" />
                    <span>{ws.shopierBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenConsultation(activeProgram.modalIndex)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-on-dark text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{ws.consultBtn}</span>
                  </button>
                </div>
              </div>

              {/* Document Title & Overview */}
              <div className="space-y-2.5">
                <h1 className="font-serif text-2xl sm:text-3xl xl:text-4xl font-semibold text-ink leading-tight">
                  {activeProgram.headline}
                </h1>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-3xl">
                  {activeProgram.overview}
                </p>
              </div>

              {/* 4 Structured Spine Modules */}
              <div className="space-y-4 pt-1">
                {activeProgram.modules.map((mod) => (
                  <div key={mod.heading} className="space-y-1.5">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-ink">
                      {mod.heading}
                    </h3>
                    <div className="border-l-2 border-brand pl-4 space-y-1">
                      <p className="text-xs sm:text-sm font-semibold text-ink">
                        {mod.lead}
                      </p>
                      <ul className="space-y-1">
                        {mod.bullets.map((b) => (
                          <li
                            key={b}
                            className="text-xs sm:text-[0.82rem] text-ink-secondary flex items-start gap-2 leading-relaxed"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-ink-muted mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Prompt & Primary Action */}
            <div className="pt-5 pb-16 lg:pb-14 mt-6 border-t border-line-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenConsultation(activeProgram.modalIndex)}
                className="inline-flex items-center gap-2 text-xs text-ink-muted hover:text-ink-brand text-left transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0 text-ink-brand" aria-hidden="true" />
                <span>{ws.bottomPrompt}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenConsultation(activeProgram.modalIndex)}
                className="self-end sm:self-auto shrink-0 inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-on-dark text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                {ws.primaryApplyBtn}
              </button>
            </div>
          </div>

          {/* PANE 4: Right Full-Pane Interactive Shopier Paywall */}
          <aside className="bg-workspace-inspector border-t lg:border-t-0 lg:border-l border-line-subtle relative overflow-hidden min-h-0 flex flex-col">
            <a
              href={activeProductUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ws.paywall.ariaLabel}
              className="group relative flex-1 flex flex-col justify-between px-6 py-6 pb-20 overflow-hidden cursor-pointer"
            >
              {/* Top Header Context */}
              <div className="relative z-10 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-bold text-ink">
                    {ws.inspectorTitle}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface border border-line text-[0.68rem] font-semibold text-ink-muted">
                    <Lock className="w-3 h-3 text-gold-ink" aria-hidden="true" />
                    <span>{ws.paywall.lockedTag}</span>
                  </span>
                </div>
                <p className="text-xs text-ink-muted">
                  <span>{ws.inspectorSearchPrefix} </span>
                  <span className="font-semibold text-ink">
                    {activeProgram.focusLabel}
                  </span>
                </p>
              </div>

              {/* Blurred Locked Modules Teaser Background */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-24 bottom-6 space-y-2.5 select-none pointer-events-none opacity-40 blur-[3px]"
              >
                {activeProgram.blocks.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-2xl bg-surface border border-line p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-ink truncate">
                        {block.title}
                      </p>
                      <Lock className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                    </div>
                    <p className="text-[0.68rem] text-ink-muted">{block.meta}</p>
                    <ul className="space-y-1">
                      {block.items.slice(0, 2).map((itemText) => (
                        <li
                          key={itemText}
                          className="text-[0.7rem] text-ink-secondary truncate"
                        >
                          {itemText}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Foreground Paywall Conversion Card */}
              <div className="relative z-10 my-auto pt-4">
                <div className="rounded-3xl bg-surface border border-line-gold group-hover:border-gold theme-card-border p-5 sm:p-6 theme-shadow-strong space-y-4 transition-all duration-200 group-hover:-translate-y-0.5">
                  {/* Lock Icon + Badge & Live Price */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-gold-surface border border-line-gold flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5 text-gold-ink" aria-hidden="true" />
                    </span>

                    <div className="text-right">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-soft text-ink-brand text-[0.64rem] font-bold tracking-[0.16em] uppercase">
                        {ws.paywall.badge}
                      </span>
                      {activeProductPrice && (
                        <p className="font-serif text-xl font-bold text-ink mt-0.5">
                          {activeProductPrice}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Paywall Headline & Copy */}
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-snug">
                      {ws.paywall.title}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {ws.paywall.description}
                    </p>
                  </div>

                  {/* Included Perks */}
                  <ul className="space-y-2 pt-1 border-t border-line-subtle">
                    {ws.paywall.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2 text-xs text-ink font-medium leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-gold-ink shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Primary Shopier Redirect CTA */}
                  <span className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl gold-cta-surface text-xs sm:text-sm font-bold theme-shadow-card group-hover:opacity-95 transition-opacity">
                    <span>{ws.paywall.cta}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </span>

                  {/* Official Store Security Caption */}
                  <p className="flex items-center justify-center gap-1.5 text-[0.68rem] font-medium text-ink-muted">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-gold-ink shrink-0"
                      aria-hidden="true"
                    />
                    <span>{ws.paywall.trustNote}</span>
                  </p>
                </div>
              </div>
            </a>
          </aside>
        </div>

        {/* Elevated z-30 Centered Mouse Scroll Badge Above Hero */}
        <a
          href="#packages"
          className="group absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-scroll-badge-bg text-scroll-badge-text border border-scroll-badge-border theme-card-border theme-shadow-strong hover:-translate-y-0.5 transition-all"
        >
          <span className="w-5 h-8 rounded-full border-2 border-gold flex justify-center pt-1.5 shrink-0">
            <span
              className="w-1.5 h-2 rounded-full bg-gold hero-mouse-wheel"
              aria-hidden="true"
            />
          </span>
          <span className="text-[0.64rem] font-bold tracking-[0.2em] uppercase whitespace-nowrap leading-none">
            {messages.hero.scrollLabel}
          </span>
        </a>
      </div>
    </section>
  );
}
