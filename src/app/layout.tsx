import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solid-perfume.md"),
  title: "SOLID — Parfum Solid Premium",
  description:
    "Parfumuri solide premium inspirate de cele mai iconice arome. Compacte, de lungă durată. Comandă pe Instagram.",
  keywords: [
    "parfum solid",
    "SOLID",
    "Moldova",
    "parfum premium",
    "твёрдые духи",
    "parfumuri solide",
  ],
  openGraph: {
    title: "SOLID — Parfum Solid Premium",
    description:
      "Parfumuri solide premium inspirate de cele mai iconice arome. Comandă pe Instagram.",
    type: "website",
    locale: "ro_MD",
    alternateLocale: "ru_MD",
    siteName: "SOLID",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOLID — Parfum Solid Premium",
    description:
      "Parfumuri solide premium inspirate de cele mai iconice arome.",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0B0B0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
