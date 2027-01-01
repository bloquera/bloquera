import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";
import "./globals.css";

const readingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--bloquera-font-source-reading",
  display: "swap",
  preload: false,
});

const labelFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--bloquera-font-source-label",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Bloquera",
    template: "%s | Bloquera",
  },
  description:
    "Bloquera helps beginners learn crypto with structured lessons, quizzes, dashboard progress, and an AI tutor, starting with a live Bitcoin track.",
  applicationName: "Bloquera",
  keywords: [
    "Bloquera",
    "crypto course",
    "learn crypto",
    "crypto lessons",
    "crypto quizzes",
    "crypto education",
    "Bitcoin course",
    "learn Bitcoin",
    "Bitcoin lessons",
    "Bitcoin quizzes",
    "AI tutor",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Bloquera",
    description:
      "Structured crypto learning with lessons, quizzes, dashboard progress, and an AI tutor, starting with Bitcoin.",
    url: absoluteUrl("/"),
    siteName: "Bloquera",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloquera",
    description:
      "Structured crypto learning with lessons, quizzes, dashboard progress, and an AI tutor, starting with Bitcoin.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`min-h-full bg-black text-white ${readingFont.variable} ${labelFont.variable}`}
      >
        <Navbar />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
