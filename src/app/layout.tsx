import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Alex_Brush } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const alexBrush = Alex_Brush({
  weight: "400",
  variable: "--font-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tudor Akademi | LGS & YKS Eğitim ve Danışmanlık",
  description: "LGS ve YKS süreçlerinde, kişiye özel planlama, takip ve motivasyon desteğiyle hedeflerine birlikte ulaşalım.",
  icons: {
    icon: "/images/crest.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${jakarta.variable} ${alexBrush.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#fbf9f5] text-[#2c2420]">
        {children}
      </body>
    </html>
  );
}
