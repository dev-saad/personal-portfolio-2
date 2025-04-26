import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollListener from "@/components/ScrollListener";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionConfig } from "motion/react";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Donegal_One, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
 variable: "--font-sans",
 subsets: ["latin"],
});

const donegalOne = Donegal_One({
 variable: "--font-donegal",
 weight: "400",
 subsets: ["latin"],
});

export const screenSm = "(width >= 40rem)";

export const metadata: Metadata = {
 title: "Saad Karim | Front-End Developer",
 description:
  "Freelance front-end developer building clean, fast websites with React, Next.js, and Tailwind CSS.",
 icons: {
  icon: [
   {
    media: "(prefer-color-scheme: light)",
    url: "/favicon/light.png",
    href: "/favicon/light.png",
   },
   {
    media: "(prefer-color-scheme: dark)",
    url: "/favicon/dark.png",
    href: "/favicon/dark.png",
   },
  ],
 },
 keywords: [
  "Front-end developer",
  "React developer",
  "Next.js developer",
  "Tailwind CSS",
  "Web development",
 ],
 authors: [{ name: "Saad Karim", url: "https://alsaadkarim.com" }],
 creator: "Saad Karim",
 metadataBase: new URL("https://alsaadkarim.com"),
 openGraph: {
  title: "Saad Karim | Front-End Developer",
  description:
   "Freelance front-end developer building clean, fast websites with React, Next.js, and Tailwind CSS",
  url: "https://alsaadkarim.com",
  siteName: "Saad Karim",
  images: [
   {
    url: "/images/saad-social-profile.png",
    width: 1200,
    height: 630,
    alt: "Saad Karim Portfolio",
   },
  ],
  locale: "en_US",
  type: "website",
 },
 twitter: {
  card: "summary_large_image",
  title: "Saad Karim | Front-End Developer",
  description:
   "Building fast and responsive websites using React, Next.js, and Tailwind CSS.",
  images: ["/images/saad-social-profile.png"],
  creator: "@alsaadkarim", // optional
 },
 alternates: {
  canonical: "https://alsaadkarim.com",
 },
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
  <html lang="en" suppressHydrationWarning>
   <body
    className={`flex min-h-screen flex-col ${geistSans.variable} ${donegalOne.variable} antialiased md:subpixel-antialiased relative py-[100px] md:py-[142px] no-scrollbar`}>
    {/* <div className="absolute inset-0 grid grid-cols-12 gap-5 px-[178px] pointer-events-none z-10 bg-transparent">
     {Array.from({ length: 12 }).map((_, index) => (
      <div key={index} className="bg-black/10 h-full"></div>
     ))}
    </div> */}
    {/* <div className="absolute inset-0 grid grid-rows-8 gap-5 pointer-events-none z-10 bg-transparent h-screen">
     {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="bg-black/10 w-full"></div>
     ))}
    </div> */}

    <ThemeProvider enableSystem attribute="class" defaultTheme="system">
     <ScrollListener />
     <MotionConfig reducedMotion="user">
      <Header />
      <main className="grow flex flex-col">{children}</main>
      <Footer />
     </MotionConfig>
    </ThemeProvider>
    <Analytics />
    <SpeedInsights />
   </body>
  </html>
 );
}
