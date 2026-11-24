import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Alex_Brush } from "next/font/google";
import trMessages from "@/i18n/locales/tr.json";
import { ThemeProvider } from "@/context/ThemeContext";
import { I18nProvider } from "@/context/I18nContext";
import {
  CONTRAST_STORAGE_KEY,
  DEFAULT_CONTRAST_MODE,
  DEFAULT_LOCALE,
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
} from "@/lib/preferences";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
});

const alexBrush = Alex_Brush({
  weight: "400",
  variable: "--font-alex",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: trMessages.meta.title,
  description: trMessages.meta.description,
  manifest: "/assets/favicon/site.webmanifest",
  icons: {
    icon: [
      { url: "/assets/favicon/favicon.ico", sizes: "any" },
      { url: "/assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/favicon/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/assets/favicon/favicon.ico",
    apple: [
      { url: "/assets/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const themeInitScript = `(() => {
  try {
    const theme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    const contrast = localStorage.getItem(${JSON.stringify(CONTRAST_STORAGE_KEY)});
    const root = document.documentElement;
    if (theme === "dark" || theme === "light") root.dataset.theme = theme;
    if (contrast === "high" || contrast === "normal") root.dataset.contrast = contrast;
  } catch {
    // The document attributes already contain the defaults.
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      data-theme={DEFAULT_THEME_MODE}
      data-contrast={DEFAULT_CONTRAST_MODE}
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${alexBrush.variable} motion-safe:scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-canvas text-ink">
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
