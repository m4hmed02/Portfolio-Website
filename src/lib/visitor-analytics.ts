export const VISIT_SOURCES = [
  "Direct",
  "Internal navigation",
  "Google",
  "Bing",
  "Yahoo",
  "DuckDuckGo",
  "Social media",
  "Other referral",
] as const;

export type VisitSource = (typeof VISIT_SOURCES)[number];

export function isVisitSource(value: unknown): value is VisitSource {
  return (
    typeof value === "string" &&
    VISIT_SOURCES.some((source) => source === value)
  );
}

export function getPageCategory(pathname: string) {
  if (pathname === "/") return "Home page";
  if (/^\/projects\/[^/]+\/?$/.test(pathname)) return "Project detail";
  return "Other public page";
}

export function getReferrerSource(
  referrer: string,
  currentHostname: string
): VisitSource {
  if (!referrer) return "Direct";

  let hostname: string;
  try {
    hostname = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "Direct";
  }

  if (hostname === currentHostname.toLowerCase().replace(/^www\./, "")) {
    return "Internal navigation";
  }
  if (/(^|\.)google\./.test(hostname)) return "Google";
  if (/(^|\.)bing\.com$/.test(hostname)) return "Bing";
  if (/(^|\.)yahoo\.com$/.test(hostname)) return "Yahoo";
  if (/(^|\.)duckduckgo\.com$/.test(hostname)) return "DuckDuckGo";
  if (
    /(^|\.)(facebook|instagram|linkedin|tiktok|twitter|x|youtube|reddit)\.com$/.test(
      hostname
    ) ||
    hostname === "t.co"
  ) {
    return "Social media";
  }
  return "Other referral";
}
