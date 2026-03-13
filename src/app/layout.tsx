import type { Metadata } from "next";
import { Inter, Outfit, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* ─── Fonts ──────────────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* ─── SEO Metadata ───────────────────────────────────────────────────── */
const BASE_URL = "https://gsap-animations.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "GSAP Animations — Complete Reference 2026",
    template: "%s | GSAP Animations",
  },
  description:
    "Complete GSAP animations reference. Core methods, easing functions, timelines, ScrollTrigger, Draggable, MotionPath and more. Interactive guide with code examples.",
  keywords: [
    "GSAP",
    "animations",
    "GreenSock",
    "ScrollTrigger",
    "web animations",
    "JavaScript animations",
    "Framer Motion alternative",
    "scroll-based animations",
    "interactive animations",
  ],
  authors: [{ name: "GSAP Animations" }],
  creator: "GSAP Animations",
  publisher: "GSAP Animations",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "GSAP Animations — Complete Reference 2026",
    description:
      "Complete GSAP animations reference with code examples.",
    url: BASE_URL,
    siteName: "GSAP Animations",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "GSAP Animations — Complete Reference 2026",
    description:
      "Complete GSAP animations reference with code examples.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-dark-900 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
