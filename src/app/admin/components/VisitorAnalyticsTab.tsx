"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CalendarDays,
  Globe2,
  Layers3,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { VisitSource } from "@/lib/visitor-analytics";

interface VisitRow {
  id: string;
  day: string;
  page: string;
  source: VisitSource;
  views: number;
  lastVisitedAt: string;
}

interface AnalyticsData {
  rows: VisitRow[];
  totalViews: number;
  todayViews: number;
}

const cardClass =
  "rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#192231]";

export default function VisitorAnalyticsTab() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    rows: [],
    totalViews: 0,
    todayViews: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/analytics/visits");
      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Your admin session has expired. Please sign in again."
            : "Unable to load visitor analytics."
        );
      }
      setAnalytics((await response.json()) as AnalyticsData);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load visitor analytics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const pageTypes = new Set(analytics.rows.map((row) => row.page)).size;
  const referralViews = analytics.rows
    .filter(
      (row) => row.source !== "Direct" && row.source !== "Internal navigation"
    )
    .reduce((total, row) => total + row.views, 0);

  const summaryCards = [
    {
      label: "Page views · last 30 days",
      value: analytics.totalViews,
      icon: <Activity className="h-5 w-5" />,
    },
    {
      label: "Page views · today (UTC)",
      value: analytics.todayViews,
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      label: "External-source views",
      value: referralViews,
      icon: <Globe2 className="h-5 w-5" />,
    },
    {
      label: "Page types",
      value: pageTypes,
      icon: <Layers3 className="h-5 w-5" />,
    },
  ];

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Visitor analytics
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Anonymous page views and traffic sources from the last 30 days.
            Dates and times are shown in UTC.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadAnalytics()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-[#9ab0c7] hover:text-[#355875] disabled:cursor-wait disabled:opacity-60 dark:border-gray-700 dark:bg-[#202d3f] dark:text-gray-200"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div key={card.label} className={cardClass}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {card.label}
              </p>
              <span className="rounded-xl bg-blue-50 p-2 text-[#426b91] dark:bg-[#202d3f] dark:text-[#9ab0c7]">
                {card.icon}
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold text-gray-900 dark:text-white">
              {loading ? "—" : card.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className={cardClass}>
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Recent activity
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Grouped by date, page type, and source. “Last seen” is the latest
            page view in each group, shown in UTC.
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
          >
            <p>{error}</p>
            <button
              type="button"
              onClick={() => void loadAnalytics()}
              className="mt-3 font-semibold underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        ) : loading ? (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Loading visit data...
          </p>
        ) : analytics.rows.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            No page views recorded yet. New visits will appear here as the site
            receives traffic.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  <th className="px-3 py-3 font-medium">Date</th>
                  <th className="px-3 py-3 font-medium">Page</th>
                  <th className="px-3 py-3 font-medium">Source</th>
                  <th className="px-3 py-3 text-right font-medium">Views</th>
                  <th className="px-3 py-3 font-medium">Last seen</th>
                </tr>
              </thead>
              <tbody>
                {analytics.rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-stone-100 last:border-0 dark:border-gray-800"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-gray-700 dark:text-gray-200">
                      {new Date(`${row.day}T00:00:00Z`).toLocaleDateString(
                        undefined,
                        {
                          timeZone: "UTC",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </td>
                    <td className="px-3 py-3 text-gray-700 dark:text-gray-200">
                      {row.page}
                    </td>
                    <td className="px-3 py-3 text-gray-600 dark:text-gray-300">
                      {row.source}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold text-gray-900 dark:text-white">
                      {row.views.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-gray-500 dark:text-gray-400">
                      {new Date(row.lastVisitedAt).toLocaleTimeString(
                        undefined,
                        {
                          timeZone: "UTC",
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )}{" "}
                      UTC
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="flex gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-sm text-[#355875] dark:border-[#33455b] dark:bg-[#202d3f]/70 dark:text-[#c7d4e2]">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <p>
          Privacy-first tracking: visits are aggregated by day, page type, and
          source category. This feature does not save visitor names, IP
          addresses, or unique visitor IDs. Contact form submissions remain in
          the Messages tab.
        </p>
      </div>
    </section>
  );
}
