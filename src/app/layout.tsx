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
  openGraph: {
    title: "Muhammad Ahmed | Native Android & Web Developer",
    description:
      "Native Android expert and MERN Stack Developer crafting scalable mobile and full-stack applications with modern technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
