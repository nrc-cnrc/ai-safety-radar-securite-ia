const TZ = "America/Toronto";

export function today(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: TZ });
}

export function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

// Freshness window (days) for scraped sources without a reliable feed date.
export const FRESHNESS_DAYS = 7;

// True only if dateStr parses to a date within the last `maxDays`.
// Missing or unparseable dates return false (treated as "not recent").
export function isRecent(dateStr: string | null | undefined, maxDays: number): boolean {
  if (!dateStr) return false;
  const t = new Date(dateStr).getTime();
  if (isNaN(t)) return false;
  return t >= Date.now() - maxDays * 24 * 60 * 60 * 1000;
}

const FRENCH_MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

// SGDSN (INESIA) pages only show a French date under the page type, e.g. "07 décembre 2026".
function sgdsnDate(html: string): string | null {
  const m = html.match(/sgdsn-type-name">[^<]*<span[^>]*>(\d{1,2})(?:er)? (\S+) (\d{4})</);
  const month = m ? FRENCH_MONTHS.indexOf(m[2].toLowerCase()) + 1 : 0;
  return m && month ? `${m[3]}-${String(month).padStart(2, "0")}-${m[1].padStart(2, "0")}` : null;
}

function metaContent(html: string, key: string): string | null {
  const tag = html.match(
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*>`, "i")
  )?.[0];
  return tag?.match(/content=["']([^"']+)["']/i)?.[1] ?? null;
}

// Best-effort extraction of a page's publish date from common HTML metadata.
// Returns an ISO-ish date string, or null if none found / unparseable.
export function extractPublishDate(html: string): string | null {
  const metaKeys = [
    "article:published_time",
    "article:modified_time",
    "og:updated_time",
    "publish-date",
    "publishdate",
    "date",
    "dc.date",
    "dc.date.issued",
    "dcterms.issued", // Government of Canada pages
    "dcterms.date",
    "dcterms.modified",
  ];
  const candidates = [
    sgdsnDate(html),
    // OpenAI: a "latest news" strip precedes the article, so its first <time>
    // is another page's date. The article's own date sits in the hero block.
    html.match(/data-article-hero-copy-region="meta"[^>]*><p[^>]*>([^<]+)</)?.[1] ?? null,
    ...metaKeys.map((k) => metaContent(html, k)),
    html.match(/"datePublished"\s*:\s*"([^"]+)"/i)?.[1] ?? null,
    html.match(/<time[^>]+datetime=["']([^"']+)["']/i)?.[1] ?? null,
  ];
  for (const c of candidates) {
    if (c && !isNaN(new Date(c).getTime())) return c;
  }
  return null;
}
