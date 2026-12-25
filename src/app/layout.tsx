import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeContext";
import { VisitorTracker } from "./components/VisitorTracker";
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
    "Muhammad Ahmed helps businesses get a professional website, mobile app, or custom software — built to solve real problems and delivered on time. Based in Islamabad, working with clients worldwide.",
  keywords: [
    "hire a developer for my business",
    "get a website for my business",
    "build an app for my business",
    "custom website for small business",
    "mobile app for my business",
    "software for my business",
    "get my business online",
    "professional website developer",
    "app developer for hire",
    "online store developer",
    "business website Pakistan",
    "mobile app Pakistan",
    "software developer Islamabad",
    "digital solution for business",
    "freelance developer Pakistan",
    "website and app developer",
    "turn my idea into an app",
    "build my startup app",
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
    google: "Kmt0hdbfA2OxN0ni2lhKSXgZJo3IVgOz5aTuqFzIz-Q",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ahmeddecodes",
    title: "Muhammad Ahmed | Get a Website, App or Software Built for Your Business",
    description:
      "Need a website, mobile app, or custom software for your business? Muhammad Ahmed builds digital products that solve real business problems — on time and built to last.",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Get a Website, App or Software Built for Your Business | ahmeddecodes",
    description:
      "Need a website, mobile app, or custom software for your business? Muhammad Ahmed builds digital products that solve real business problems — on time and built to last.",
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
  themeColor: "#faf9f6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className={manrope.className} suppressHydrationWarning>
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <VisitorTracker />
            {children}
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
