import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeContext";
import { SITE_URL } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ahmeddecodes",
    template: "%s | ahmeddecodes",
  },
  description:
    "Muhammad Ahmed (ahmeddecodes) is a full-stack MERN and mobile app developer based in Islamabad, Pakistan, building web and Android applications.",
  keywords: [
    "Muhammad Ahmed",
    "ahmeddecodes",
    "full-stack MERN developer",
    "mobile app developer",
    "software engineer",
    "Islamabad Pakistan",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "PASTE_GOOGLE_SEARCH_CONSOLE_VERIFICATION_TOKEN_HERE",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ahmeddecodes",
    title: "Muhammad Ahmed | Full Stack & Mobile App Developer in Islamabad",
    description:
      "Portfolio of Muhammad Ahmed (ahmeddecodes), a full-stack MERN and mobile app developer based in Islamabad, Pakistan.",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ahmed | Full Stack & Mobile App Developer",
    description:
      "Portfolio of Muhammad Ahmed (ahmeddecodes), a full-stack MERN and mobile app developer based in Islamabad, Pakistan.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      {
        url: "/brand-symbol-light.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand-symbol-dark.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: dark)",
      },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className={manrope.className} suppressHydrationWarning>
        <MotionConfig reducedMotion="user">
          <ThemeProvider>{children}</ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
