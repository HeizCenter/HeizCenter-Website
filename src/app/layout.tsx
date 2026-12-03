import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SITE_URL } from "@/lib/seo";
import { AttributionCapture } from "@/components/analytics/attribution-capture";
import { ConsentGtm } from "@/components/analytics/consent-gtm";
import { ConsentVercelAnalytics } from "@/components/analytics/consent-vercel-analytics";
import { ConsentBanner } from "@/components/consent/consent-banner";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HeizCenter - Wärmepumpen, Heizung & Sanitär in Bayern",
  description:
    "Ihr Experte für Wärmepumpen, Heizungsinstallation, Sanitär und Klimaanlagen in Bobingen, Klosterlechfeld und Gutenzell-Hürbel. Über 20 Jahre Erfahrung. Jetzt beraten lassen!",
  keywords: [
    "Wärmepumpe",
    "Heizung",
    "Sanitär",
    "Klimaanlage",
    "Bobingen",
    "Klosterlechfeld",
    "Gutenzell-Hürbel",
    "Augsburg",
    "Ulm",
    "Memmingen",
    "Heizungsinstallation",
    "Badsanierung",
  ],
  authors: [{ name: "HeizCenter" }],
  openGraph: {
    title: "HeizCenter - Wärmepumpen, Heizung & Sanitär",
    description:
      "Ihr Experte für moderne Heizungslösungen in Bayern. Über 20 Jahre Erfahrung.",
    type: "website",
    locale: "de_DE",
  },
  verification: {
    google: "P9yMnS-2eVJHIhzDgj7mMwS1qzgkciEu3LDDuwshyhs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <AttributionCapture />
        <ConsentVercelAnalytics />
        <ConsentBanner />
        <ConsentGtm />
      </body>
    </html>
  );
}
