import { readFileSync } from "fs";
import yaml from "js-yaml";
import { join } from "path";

export type Tier = 1 | 2 | 3 | 4;

export interface RssFeed {
  name: string;
  url: string;
  tier?: Tier;
}

export interface Website {
  name: string;
  sitemap: string;
  include_patterns: string[];
  tier?: Tier;
}

export interface AisiWebsite {
  name: string;
  url: string;
  urls?: string[];
  // URL substrings that mark an article link; overrides the /news, /blog... defaults.
  link_patterns?: string[];
  // For sites whose listing page is script-built: read article URLs from here.
  sitemap?: string;
  // AISI Korea news board: links are JavaScript calls, dates are in the listing.
  board?: string;
  rss?: string;
  keywords?: string[];
  tier?: Tier;
}

export interface Config {
  github_topics: string[];
  github_repos: string[];
  github_tier?: Tier;
  journal_feeds: RssFeed[];
  arxiv: {
    tier?: Tier;
    categories: string[];
    keywords: string[];
  };
  journal_keywords?: string[];
  rss_feeds: RssFeed[];
  websites: Website[];
  aisi_websites: AisiWebsite[];
  hn_keywords: {
    tier?: Tier;
    min_points?: number;
    keywords: string[];
  };
  languages: string[];
}

let _config: Config | null = null;

export function loadConfig(): Config {
  if (_config) return _config;
  const raw = readFileSync(join(process.cwd(), "config.yml"), "utf-8");
  _config = yaml.load(raw) as Config;
  return _config;
}
