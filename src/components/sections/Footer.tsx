"use client";

import React from "react";
import {
  BookOpen,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Users,
} from "lucide-react";
import BrandLogo from "@/components/widgets/BrandLogo";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";
import { SHOPIER_STORE_URL, WHATSAPP_URL } from "@/lib/constants";

export default function Footer() {
  const { messages } = useI18n();

  const programIcons = [
    GraduationCap,
    BookOpen,
    TrendingUp,
    Users,
    Layers,
  ];

  return (
    <footer className="bg-footer-bg text-ink border-t border-line relative overflow-hidden transition-colors">
      {/* Subtle Decorative Laurel Ornament */}
      <div
        className="hidden xl:block absolute right-6 bottom-12 opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <LaurelIcon side="right" className="w-24 h-48" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-line">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-block">
              <BrandLogo compact />
            </a>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-sm">
              {messages.footer.description}
            </p>

            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-bold tracking-wider uppercase text-ink-brand">
                {messages.footer.followUs}
              </p>
              <div
                aria-label={messages.a11y.socialLinks}
                className="flex items-center gap-2.5"
              >
                {[
                  {
                    label: messages.footer.social.instagram,
                    href: SHOPIER_STORE_URL,
                    short: messages.footer.social.instagramShort,
                  },
                  {
                    label: messages.footer.social.youtube,
                    href: SHOPIER_STORE_URL,
                    short: messages.footer.social.youtubeShort,
                  },
                  {
                    label: messages.footer.social.tiktok,
                    href: SHOPIER_STORE_URL,
                    short: messages.footer.social.tiktokShort,
                  },
                  {
                    label: messages.footer.social.linkedin,
                    href: SHOPIER_STORE_URL,
                    short: messages.footer.social.linkedinShort,
                  },
                ].map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    title={soc.label}
                    className="w-9 h-9 rounded-xl border border-line-strong bg-surface text-ink-brand hover:bg-brand hover:text-on-dark hover:border-brand text-xs font-bold flex items-center justify-center transition-colors"
                  >
                    {soc.short}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3.5 lg:border-l lg:border-line lg:pl-6">
            <h3 className="font-serif text-base font-bold text-ink">
              {messages.footer.columns.quickLinks.title}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
              {messages.footer.columns.quickLinks.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-ink-brand transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div className="lg:col-span-3 space-y-3.5 lg:border-l lg:border-line lg:pl-6">
            <h3 className="font-serif text-base font-bold text-ink">
              {messages.footer.columns.programs.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ink-secondary">
              {messages.footer.columns.programs.links.map((link, idx) => {
                const IconComp = programIcons[idx % programIcons.length];
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 hover:text-ink-brand transition-colors"
                    >
                      <IconComp className="w-4 h-4 text-gold-ink shrink-0" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-3.5 lg:border-l lg:border-line lg:pl-6">
            <h3 className="font-serif text-base font-bold text-ink">
              {messages.footer.columns.contact.title}
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-ink-secondary">
              <li>
                <a
                  href={`mailto:${messages.footer.columns.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-ink-brand transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-gold-ink shrink-0" aria-hidden="true" />
                  <span>{messages.footer.columns.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-ink-brand transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-ink shrink-0" aria-hidden="true" />
                  <span>{messages.footer.columns.contact.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
                <span>{messages.footer.columns.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>{messages.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4 divide-x divide-line">
            <a href="#contact" className="hover:text-ink-brand transition-colors">
              {messages.footer.legal.privacy}
            </a>
            <a href="#contact" className="pl-4 hover:text-ink-brand transition-colors">
              {messages.footer.legal.terms}
            </a>
            <a href="#contact" className="pl-4 hover:text-ink-brand transition-colors">
              {messages.footer.legal.cookies}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
