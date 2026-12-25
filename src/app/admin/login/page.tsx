"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, KeyRound, AlertCircle, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { useTheme } from "../../components/ThemeContext";
import { ThemeToggle } from "../../components/ThemeToggle";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const router = useRouter();
  const { theme } = useTheme();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      setIsRedirecting(true);
      router.replace("/admin");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="admin-shell relative flex min-h-screen items-center justify-center overflow-hidden bg-stone-50 text-gray-900 dark:bg-[#111827] dark:text-white">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#9ab0c7]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#426b91]/15 blur-3xl" />

      {isRedirecting && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-30 flex items-center justify-center bg-stone-50/90 px-6 text-center backdrop-blur-sm dark:bg-[#111827]/90"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xl dark:border-gray-700 dark:bg-[#192231]">
            <span className="h-7 w-7 shrink-0 animate-spin rounded-full border-[3px] border-[#426b91] border-t-transparent dark:border-[#9ab0c7] dark:border-t-transparent" />
            <span className="text-left">
              <span className="block font-semibold text-gray-900 dark:text-white">
                Opening your dashboard
              </span>
              <span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">
                Your sign-in was successful.
              </span>
            </span>
          </div>
        </div>
      )}

      <div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <section className="relative z-10 w-full min-h-screen flex flex-col justify-center p-6 bg-white dark:bg-[#111827] sm:min-h-fit sm:max-w-md sm:rounded-3xl sm:border sm:border-stone-200 sm:bg-white sm:p-9 sm:shadow-[0_24px_70px_-35px_rgba(15,23,42,0.35)] dark:sm:border-gray-700 dark:sm:bg-[#192231]">
        <Link href="/" aria-label="Go to ahmeddecodes home" className="inline-flex rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#426b91]">
          <Image
            src={theme === "dark" ? "/brand-logo-dark.svg" : "/brand-logo-light.svg"}
            alt="ahmeddecodes"
            width={190}
            height={33}
            className="h-auto w-44 object-contain"
          />
        </Link>

        <div className="mb-7 mt-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#426b91] dark:border-gray-700 dark:bg-[#202d3f] dark:text-[#9ab0c7]">
            <ShieldCheck className="h-4 w-4" />
            Secure admin access
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            Admin Portal
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            Sign in to manage your portfolio content.
          </p>
        </div>

        {error && (
          <div role="alert" className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5" aria-label="Admin sign in">
          <div>
            <label htmlFor="admin-username" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Username
            </label>
            <div className="relative">
              <User aria-hidden="true" className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#426b91] dark:text-[#9ab0c7]" />
              <input
                id="admin-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="Enter username"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#426b91] focus:ring-4 focus:ring-[#426b91]/10 dark:border-gray-700 dark:bg-[#111827] dark:text-white dark:placeholder:text-gray-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Password
            </label>
            <div className="relative">
              <KeyRound aria-hidden="true" className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#426b91] dark:text-[#9ab0c7]" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter password"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#426b91] focus:ring-4 focus:ring-[#426b91]/10 dark:border-gray-700 dark:bg-[#111827] dark:text-white dark:placeholder:text-gray-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#426b91] px-4 py-3 font-semibold text-white shadow-sm transition-all hover:bg-[#355875] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#426b91] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                {isRedirecting ? "Opening dashboard..." : "Signing in..."}
              </>
            ) : (
              <>
                Sign In <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-[#426b91] dark:text-gray-400 dark:hover:text-[#9ab0c7]">
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}
