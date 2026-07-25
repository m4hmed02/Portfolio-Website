import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmeddecodes.vercel.app"),
  title: "Muhammad Ahmed | Native Android & Web Developer",
  description:
    "Portfolio of Muhammad Ahmed — a Native Android expert and MERN Stack Developer specializing in Kotlin, Java, React, and Node.js. Building scalable mobile and web applications.",
  keywords: [
    "Muhammad Ahmed",
    "Native Android Developer",
    "Android App Developer",
    "Kotlin",
    "Java",
    "Mobile Development",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Ahmed" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Muhammad Ahmed | Native Android & Web Developer",
    description:
      "Native Android expert and MERN Stack Developer crafting scalable mobile and full-stack applications with modern technologies.",
    url: "https://ahmeddecodes.vercel.app",
    siteName: "Muhammad Ahmed Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo_dark_theme.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Ahmed - Native Android & Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ahmed | Native Android & Web Developer",
    description:
      "Native Android expert and MERN Stack Developer crafting scalable mobile and full-stack applications with modern technologies.",
    images: ["/logo_dark_theme.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Ahmed",
    url: "https://ahmeddecodes.vercel.app",
    jobTitle: "Native Android & Web Developer",
    sameAs: ["https://github.com/m4hmed02"],
    knowsAbout: [
      "Android Development",
      "Kotlin",
      "Java",
      "React",
      "Node.js",
      "MERN Stack",
      "Mobile App Development",
      "Full Stack Development",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
