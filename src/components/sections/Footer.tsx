"use client";

import {
  BookOpen,
  Camera,
  EighthNote,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  RectangleLandscapePlay,
  TrendingUp,
  Users,
} from "lucide-react";
import BrandLogo from "@/components/widgets/BrandLogo";
import LaurelIcon from "@/components/widgets/LaurelIcon";
import { useI18n } from "@/context/I18nContext";
import { WHATSAPP_URL } from "@/lib/constants";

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
    <footer className="site-footer relative shrink-0 overflow-hidden border-t">
      <div className="pointer-events-none absolute -right-3 bottom-9 hidden rotate-12 opacity-25 lg:block" aria-hidden="true">
        <LaurelIcon side="left" className="h-44 w-24" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8">
        <div className="grid gap-x-5 gap-y-6 py-7 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.95fr_1.25fr_1fr_1.35fr] lg:pb-14">
          <div className="space-y-2.5 sm:col-span-2 lg:col-span-1">
            <a href="#home" aria-label={messages.brand.logoAlt} className="inline-block rounded-sm">
              <BrandLogo compact />
            </a>
            <p className="footer-secondary max-w-xs text-sm leading-relaxed">{description}</p>

            <p className="pt-1 text-sm font-semibold">{followUs}</p>
            <ul aria-label={followUs} className="footer-icon flex items-center gap-3.5">
              <li title={social.instagram}>
                <Camera className="size-5" aria-hidden="true" />
                <span className="sr-only">{social.instagram}</span>
              </li>
              <li title={social.youtube}>
                <RectangleLandscapePlay className="size-5" aria-hidden="true" />
                <span className="sr-only">{social.youtube}</span>
              </li>
              <li title={social.tiktok}>
                <EighthNote className="size-5" aria-hidden="true" />
                <span className="sr-only">{social.tiktok}</span>
              </li>
              <li title={social.linkedin}>
                <span className="text-lg leading-none font-extrabold" aria-hidden="true">in</span>
                <span className="sr-only">{social.linkedin}</span>
              </li>
            </ul>
          </div>

          {linkColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="footer-column min-w-0 space-y-2.5 lg:border-l lg:pl-4 xl:pl-5"
            >
              <h2 className="text-sm font-bold">{column.title}</h2>
              <ul className="footer-secondary space-y-2 text-sm leading-snug">
                {column.links.map((link, index) => {
                  const Icon = "icons" in column ? column.icons?.[index] : undefined;
                  return (
                    <li key={link.label}>
                      <a href={link.href} className="inline-flex items-start gap-2 transition-colors">
                        {Icon && <Icon className="footer-icon mt-0.5 size-4 shrink-0" aria-hidden="true" />}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          <div className="footer-column min-w-0 space-y-2.5 lg:border-l lg:pl-4 xl:pl-5">
            <h2 className="text-sm font-bold">{contact.title}</h2>
            <address className="footer-secondary text-sm leading-snug not-italic">
              <ul className="space-y-2">
                <li>
                  <a href={`mailto:${contact.email}`} className="flex items-start gap-2 transition-colors">
                    <Mail className="footer-icon mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span className="wrap-anywhere">{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 transition-colors"
                  >
                    <Phone className="footer-icon mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="footer-icon mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{contact.address}</span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="footer-bottom footer-secondary flex flex-col items-start gap-2 border-t px-9 pt-3 pb-1 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-5 sm:pr-32 sm:pl-36 lg:px-0">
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
