import AppProviders from "@/components/providers/AppProviders";
import CommandPalette from "@/components/sections/CommandPalette";
import Footer from "@/components/sections/Footer";
import HeaderSwitch from "@/components/sections/HeaderSwitch";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { buildPersonJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_DATA.siteUrl),
  title: {
    default: `${PORTFOLIO_DATA.name} — React & Next.js Front-End Developer`,
    template: `%s | ${PORTFOLIO_DATA.name}`,
  },
  description: PORTFOLIO_DATA.positioning,
  keywords: [
    "Saad Karim",
    "Front-End Developer",
    "Creative Engineer",
    "React Developer",
    "Next.js Developer",
    "Three.js Portfolio",
    "WordPress Performance",
    "Haulta",
    "Tailwind CSS",
    "TypeScript",
  ],
  authors: [{ name: PORTFOLIO_DATA.name, url: PORTFOLIO_DATA.siteUrl }],
  creator: PORTFOLIO_DATA.name,
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: light)",
        url: "/images/favicon-light.png",
        href: "/images/favicon-light.png",
      },
      {
        media: "(prefers-color-scheme: dark)",
        url: "/images/favicon-dark.png",
        href: "/images/favicon-dark.png",
      },
    ],
  },
  openGraph: {
    title: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.role}`,
    description: PORTFOLIO_DATA.positioning,
    url: PORTFOLIO_DATA.siteUrl,
    siteName: PORTFOLIO_DATA.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.role}`,
    description: PORTFOLIO_DATA.positioning,
    creator: PORTFOLIO_DATA.handle,
  },
  alternates: {
    canonical: PORTFOLIO_DATA.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const personJsonLd = buildPersonJsonLd();
  const websiteJsonLd = buildWebsiteJsonLd();
  const isVercel = process.env.VERCEL === "1";

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-bg font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent-bright focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <AppProviders>
          <HeaderSwitch />
          <CommandPalette />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProviders>

        {isVercel ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
