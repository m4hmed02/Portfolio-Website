import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center text-gray-900 dark:bg-gray-900 dark:text-white">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-gray-600 dark:text-gray-300">
        The page you requested could not be found.
      </p>
      <Link
        href="/"
        className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Return to home
      </Link>
    </main>
  );
}
