"use client";

import { useId, useState, type ReactNode } from "react";
import {
  BookOpen,
  Camera,
  ChevronDown,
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
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/constants";

const programIcons = [GraduationCap, BookOpen, TrendingUp, Users, Layers];

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <div className="min-w-0 rounded-xl border border-line bg-surface text-center lg:space-y-2.5 lg:rounded-none lg:border-0 lg:border-l lg:border-line-gold lg:bg-transparent lg:pl-4 lg:text-left xl:pl-5">
      <h2 className="hidden text-sm font-bold lg:block">{title}</h2>
      <h2 className="lg:hidden">
        <button
          type="button"
          aria-controls={contentId}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="relative flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-10 py-2.5 text-sm font-bold transition-colors hover:text-ink-brand focus-visible:-outline-offset-2"
        >
          {title}
          <ChevronDown
            className={`absolute right-4 size-4 text-gold-ink motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h2>
      <div
        id={contentId}
        className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200 lg:grid-rows-[1fr] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className={`min-h-0 overflow-hidden lg:visible lg:overflow-visible ${open ? "visible" : "invisible"}`}>
          <div className="px-4 pb-4 lg:p-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const { messages } = useI18n();
  const { description, followUs, columns, social, copyright, legal } = messages.footer;
  const { quickLinks, programs, corporate, contact } = columns;
  const linkColumns = [
    quickLinks,
    { ...programs, icons: programIcons },
    corporate,
  ];

  return (
    <footer className="relative shrink-0 overflow-hidden border-t border-line-gold bg-footer-bg text-ink transition-colors">
      <div className="pointer-events-none absolute -right-3 bottom-9 hidden rotate-12 opacity-25 lg:block" aria-hidden="true">
        <LaurelIcon side="left" className="h-44 w-24" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8">
        <div className="mx-auto grid max-w-lg gap-2.5 py-7 lg:max-w-none lg:grid-cols-[1.45fr_0.95fr_1.25fr_1fr_1.35fr] lg:gap-5 lg:pb-14">
          <div className="mb-3 space-y-2.5 text-center lg:mb-0 lg:text-left">
            <a href="#home" aria-label={messages.brand.logoAlt} className="inline-block rounded-sm">
              <BrandLogo compact />
            </a>
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-ink-secondary lg:mx-0">{description}</p>

            <p className="pt-1 text-sm font-semibold">{followUs}</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-2 rounded-sm text-sm font-semibold text-gold-ink transition-colors hover:text-ink-brand focus-visible:text-ink-brand"
            >
              <Camera className="size-5" aria-hidden="true" />
              {social.instagram}
            </a>
          </div>

          {linkColumns.map((column) => (
            <FooterGroup key={column.title} title={column.title}>
              <nav aria-label={column.title}>
                <ul className="space-y-2 text-sm leading-snug text-ink-secondary">
                  {column.links.map((link, index) => {
                    const Icon = "icons" in column ? column.icons?.[index] : undefined;
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink-brand focus-visible:text-ink-brand lg:items-start lg:py-0"
                        >
                          {Icon && <Icon className="size-4 shrink-0 text-gold-ink lg:mt-0.5" aria-hidden="true" />}
                          <span>{link.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </FooterGroup>
          ))}

          <FooterGroup title={contact.title}>
            <address className="text-sm leading-snug text-ink-secondary not-italic">
              <ul className="space-y-2">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex max-w-full items-start gap-2 transition-colors hover:text-ink-brand focus-visible:text-ink-brand"
                  >
                    <Mail className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    <span className="wrap-anywhere">{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 transition-colors hover:text-ink-brand focus-visible:text-ink-brand"
                  >
                    <Phone className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                </li>
                <li className="flex items-start justify-center gap-2 lg:justify-start">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                  <span>{contact.address}</span>
                </li>
              </ul>
            </address>
          </FooterGroup>
        </div>

        <div className="footer-bottom flex flex-col items-center gap-2 border-t border-line-gold px-9 pt-3 pb-2 text-center text-xs text-ink-secondary sm:px-36 lg:flex-row lg:flex-wrap lg:justify-between lg:gap-x-5 lg:px-0 lg:pb-1 lg:text-left">
          <p>{copyright}</p>
          <ul className="flex flex-wrap items-center justify-center gap-y-2">
            <li>{legal.privacy}</li>
            <li>{legal.terms}</li>
            <li>{legal.cookies}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
