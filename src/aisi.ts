import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import { loadConfig } from "./config.js";
import { fetchSitemap } from "./web.js";
import { daysAgo, formatDate, FRESHNESS_DAYS, isRecent, extractPublishDate } from "./date.js";

export interface AisiItem {
  institute: string;
  title: string;
  url: string;
  excerpt: string;
}

interface AisiState {
  [institute: string]: string[];
}

const STATE_FILE = join(process.cwd(), "digests", "aisi-state.json");

function loadState(): AisiState {
  if (existsSync(STATE_FILE)) {
    return JSON.parse(readFileSync(STATE_FILE, "utf-8"));
  }
  return {};
}

function saveState(state: AisiState): void {
  writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

export async function fetchAisi(): Promise<AisiItem[]> {
  const config = loadConfig();
  const cutoff = formatDate(daysAgo(1));
  const state = loadState();
  const items: AisiItem[] = [];

  for (const site of config.aisi_websites) {
    try {
      const knownUrls = new Set(state[site.name] || []);
      const foundUrls: string[] = [];

      // Try RSS feed first if available — has dates, most reliable
      if (site.rss) {
        const rssItems = await fetchRss(site.rss, site.name, site.keywords, cutoff);
        for (const item of rssItems) {
          if (!knownUrls.has(item.url)) {
            items.push(item);
          }
          foundUrls.push(item.url);
        }
      }

      // Scrape all configured URLs for links, but only return NEW ones not seen before
      const scrapeUrls = site.sitemap || site.board ? [] : [site.url, ...(site.urls || [])];
      const pageUrls: AisiItem[] = site.sitemap
        ? await sitemapLinks(site.sitemap, site.name, site.link_patterns ?? [])
        : [];
      for (const scrapeUrl of scrapeUrls) {
        pageUrls.push(...await scrapePageLinks(scrapeUrl, site.name, site.link_patterns));
      }
      for (const item of pageUrls) foundUrls.push(item.url);

      if (site.board) {
        for (const item of await boardArticles(site.board, site.name)) {
          if (!knownUrls.has(item.url)) items.push(item);
          foundUrls.push(item.url);
        }
      }

      // Scraped index links carry no date, so a newly-listed URL can still point
      // to old content. Fetch each new candidate and keep only recent ones.
      const newCandidates = pageUrls.filter((it) => !knownUrls.has(it.url));
      for (const item of newCandidates.slice(0, 15)) {
        if (await isRecentArticle(item.url)) items.push(item);
        await new Promise((r) => setTimeout(r, 200));
      }

      // Update state with all URLs we've ever seen
      state[site.name] = [...new Set([...Array.from(knownUrls), ...foundUrls])];
    } catch (e) {
      console.error(`[aisi] Error fetching ${site.name}:`, e);
    }
  }

  saveState(state);

  // Deduplicate by URL
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}

async function fetchRss(
  rssUrl: string,
  institute: string,
  keywords: string[] | undefined,
  cutoff: string
): Promise<AisiItem[]> {
  const items: AisiItem[] = [];
  try {
    const res = await fetch(rssUrl, {
      headers: { "User-Agent": "AI-Safety-Daily-Brief/1.0" },
    });
    if (!res.ok) return [];
    const xml = await res.text();

    const itemBlocks = xml.split(/<item[\s>]/);
    for (const block of itemBlocks.slice(1, 21)) {
      const title = block.match(/<title[^>]*>(.*?)<\/title>/s)?.[1]?.replace(/<!\[CDATA\[(.*?)\]\]>/, "$1").trim() || "";
      const link = block.match(/<link[^>]*>(.*?)<\/link>/s)?.[1]?.trim() || "";
      const desc = block.match(/<description[^>]*>(.*?)<\/description>/s)?.[1]?.replace(/<!\[CDATA\[(.*?)\]\]>/, "$1").replace(/<[^>]+>/g, "").trim() || "";
      const pubDate = block.match(/<pubDate[^>]*>(.*?)<\/pubDate>/s)?.[1]?.trim();

      if (!title || !link) continue;

      // Strict date filter — only include items from the last 2 days
      if (pubDate) {
        const d = new Date(pubDate);
        if (!isNaN(d.getTime()) && formatDate(d) < cutoff) continue;
      }

      // Keyword filter if specified
      if (keywords && keywords.length > 0) {
        const text = `${title} ${desc}`.toLowerCase();
        if (!keywords.some((kw) => text.includes(kw.toLowerCase()))) continue;
      }

      items.push({ institute, title, url: link, excerpt: desc.slice(0, 500) });
    }
  } catch (e) {
    console.error(`[aisi] RSS error for ${institute}:`, e);
  }
  return items;
}

async function sitemapLinks(
  sitemap: string,
  institute: string,
  linkPatterns: string[]
): Promise<AisiItem[]> {
  const entries = await fetchSitemap(sitemap, linkPatterns);
  if (entries.length === 0) console.warn(`[aisi] ${institute}: no links matched in ${sitemap}`);
  return entries
    .filter((e) => !e.lastmod || isRecent(e.lastmod, FRESHNESS_DAYS))
    .map((e) => ({
      institute,
      title: e.loc.split("/").filter(Boolean).pop()!.replace(/-/g, " "),
      url: e.loc,
      excerpt: "",
    }));
}

// Recent posts from the Korea AISI board. Posts open through article.view('144'),
// which resolves to <board>/144, so there are no hrefs to scrape.
async function boardArticles(board: string, institute: string): Promise<AisiItem[]> {
  // The site is intermittently unreachable, so try twice.
  const request = () =>
    fetch(board, {
      headers: { "User-Agent": "AI-Safety-Daily-Brief/1.0" },
      signal: AbortSignal.timeout(60_000),
    });
  const res = await request().catch(request);
  if (!res.ok) {
    console.warn(`[aisi] ${institute}: HTTP ${res.status} for ${board}`);
    return [];
  }
  const html = await res.text();

  const posts = [
    ...html.matchAll(
      /article\.view\('(\d+)'\)[\s\S]*?class="date">([\d-]+)<[\s\S]*?class="subject[^"]*">([\s\S]*?)<\/strong>/g
    ),
  ];
  if (posts.length === 0) console.warn(`[aisi] ${institute}: no posts matched on ${board}`);
  return posts
    .filter(([, , date]) => isRecent(date, FRESHNESS_DAYS))
    .map(([, id, , title]) => ({
      institute,
      title: title.replace(/\s+/g, " ").trim(),
      url: `${board}/${id}`,
      excerpt: "",
    }));
}

async function scrapePageLinks(
  url: string,
  institute: string,
  linkPatterns?: string[]
): Promise<AisiItem[]> {
  const items: AisiItem[] = [];
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "AI-Safety-Daily-Brief/1.0" },
    });
    if (!res.ok) {
      console.warn(`[aisi] ${institute}: HTTP ${res.status} for ${url}`);
      return [];
    }
    const html = await res.text();

    const linkPattern = /<a\s[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gs;
    const baseUrl = new URL(url);
    const seen = new Set<string>();

    for (const match of html.matchAll(linkPattern)) {
      let href = match[1];
      const text = match[2].replace(/<[^>]+>/g, "").trim();

      if (!text || text.length < 15 || text.length > 300) continue;

      // Resolve relative URLs
      if (href.startsWith("/")) href = `${baseUrl.origin}${href}`;
      if (!href.startsWith("http")) continue;
      if (seen.has(href)) continue;
      seen.add(href);

      // Only include links that look like news/blog/publication content
      const lowerHref = href.toLowerCase();
      const newsPatterns = linkPatterns ?? ["/news", "/blog", "/post", "/research", "/publication", "/update", "/press", "/announce", "/report"];
      if (!newsPatterns.some((p) => lowerHref.includes(p))) continue;

      items.push({ institute, title: text, url: href, excerpt: "" });
    }
  } catch (e) {
    console.error(`[aisi] Scrape error for ${institute}:`, e);
  }
  if (items.length === 0) console.warn(`[aisi] ${institute}: no links matched on ${url}`);
  return items.slice(0, 10);
}

// J-AISI pages carry no date metadata; their URLs end in YYMMDD (e.g. /261222/).
function dateFromUrl(url: string): string | null {
  const m = url.match(/^https:\/\/aisi\.go\.jp\/.*\/(\d{2})(\d{2})(\d{2})(?:_\d+)?\/$/);
  return m ? `20${m[1]}-${m[2]}-${m[3]}` : null;
}

// Fetch a scraped link's page and decide whether it was published recently.
// Pages without a detectable date are treated as not recent (excluded).
async function isRecentArticle(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "AI-Safety-Daily-Brief/1.0" },
    });
    if (!res.ok) return false;
    const html = await res.text();
    return isRecent(extractPublishDate(html) ?? dateFromUrl(url), FRESHNESS_DAYS);
  } catch {
    return false;
  }
}
