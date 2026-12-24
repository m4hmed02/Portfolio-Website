import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ahmeddecodes | Admin",
  description: "Private portfolio content management.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
