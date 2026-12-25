"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getReferrerSource } from "@/lib/visitor-analytics";

export function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    if (lastTrackedPath.current === pathname) return;

    const source = lastTrackedPath.current
      ? "Internal navigation"
      : getReferrerSource(document.referrer, window.location.hostname);
    lastTrackedPath.current = pathname;

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, source }),
      keepalive: true,
    }).catch((error) => {
      console.error("Failed to record anonymous page view.", error);
    });
  }, [pathname]);

  return null;
}
