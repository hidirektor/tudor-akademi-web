"use client";

import {
  BookOpen,
  Camera,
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
        <div className="grid gap-x-5 gap-y-6 py-7 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.95fr_1.25fr_1fr_1.35fr] lg:pb-14">
          <div className="space-y-2.5 sm:col-span-2 lg:col-span-1">
            <a href="#home" aria-label={messages.brand.logoAlt} className="inline-block rounded-sm">
              <BrandLogo compact />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">{description}</p>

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
            <nav
              key={column.title}
              aria-label={column.title}
              className="min-w-0 space-y-2.5 border-line-gold lg:border-l lg:pl-4 xl:pl-5"
            >
              <h2 className="text-sm font-bold">{column.title}</h2>
              <ul className="space-y-2 text-sm leading-snug text-ink-secondary">
                {column.links.map((link, index) => {
                  const Icon = "icons" in column ? column.icons?.[index] : undefined;
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-start gap-2 transition-colors hover:text-ink-brand focus-visible:text-ink-brand"
                      >
                        {Icon && <Icon className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          <div className="min-w-0 space-y-2.5 border-line-gold lg:border-l lg:pl-4 xl:pl-5">
            <h2 className="text-sm font-bold">{contact.title}</h2>
            <address className="text-sm leading-snug text-ink-secondary not-italic">
              <ul className="space-y-2">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-2 transition-colors hover:text-ink-brand focus-visible:text-ink-brand"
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
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                  <span>{contact.address}</span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="footer-bottom flex flex-col items-start gap-2 border-t border-line-gold px-9 pt-3 pb-1 text-xs text-ink-secondary sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-5 sm:pr-32 sm:pl-36 lg:px-0">
          <p>{copyright}</p>
          <ul className="flex flex-wrap items-center gap-y-2">
            <li>{legal.privacy}</li>
            <li>{legal.terms}</li>
            <li>{legal.cookies}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
