import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { blogRedirects } from "@/lib/blog-redirects";

// Spook hosted-blog client. Fetches this site's published articles from Spook's
// read API and lets the site render them as a blog - no CMS, no database.
// The site runs with cacheComponents, so freshness comes from `"use cache"` +
// cacheLife below rather than ISR's `revalidate`: publish in Spook, and the new
// post appears once the cached feed expires.
//
// Required env (server-side only - never prefix with NEXT_PUBLIC_):
//   SPOOK_BLOG_API_URL   the API base shown in Spook's publishing settings
//   SPOOK_BLOG_API_KEY   the API key generated there
// When they're missing the blog renders empty instead of failing the build.

const API_BASE = (process.env.SPOOK_BLOG_API_URL ?? "").replace(/\/$/, "");
const API_KEY = process.env.SPOOK_BLOG_API_KEY ?? "";


export type BlogArticleSummary = {
  id: string;
  title: string;
  slug: string;
  teaser: string;
  metaTitle: string;
  metaDescription: string;
  featuredImageUrl: string | null;
  featuredImageAlt: string | null;
  publishedAt: string | null; // ISO-8601
};

export type BlogArticle = BlogArticleSummary & {
  featuredSnippet: string;
  contentHtml: string;
  contentMarkdown: string;
  // Experimental YouTube embed (already part of contentHtml as a click-to-load
  // facade); null/absent when the article has none.
  videoEmbed?: {
    videoId: string;
    title: string;
    url: string;
    thumbnailUrl?: string;
  } | null;
  faqs: { question: string; answer: string }[];
  language: string;
  url: string;
  author: string | null;
  structuredData: Record<string, unknown>;
  jsonLd: string;
};

export type BlogMeta = {
  name: string;
  domain: string;
  language: string;
  // Site's IndexNow ownership key (public), served at /blog/indexnow.txt so
  // Spook's publish-time pings to search engines validate. Null until Spook
  // has minted one (happens on the first live publish).
  indexNowKey?: string | null;
};

// Cached JSON for one read-API path; null when unconfigured, unreachable or not
// found. Responses aren't serializable, so the cache holds the parsed body.
async function feed<T>(path: string): Promise<T | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("spook-blog");
  if (!API_BASE || !API_KEY) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, { headers: { Authorization: `Bearer ${API_KEY}` } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

// All published articles, newest first (up to `limit`, max 100 per request).
// Always fetch with the same URL so every caller (/blog index, related posts,
// sitemap, RSS) shares one cache entry. A per-call `limit` in the
// query string would split the cache and let the index go stale while "Keep
// reading" on a post page shows fresher results.
const LIST_FETCH_LIMIT = 100;

export async function getArticles(limit = 100): Promise<BlogArticleSummary[]> {
  const data = await feed<{ articles?: BlogArticleSummary[] }>(`/blog/articles?limit=${LIST_FETCH_LIMIT}`);
  // Posts a site page replaced redirect there, so nothing lists them (src/lib/blog-redirects.ts).
  return (data?.articles ?? []).filter((a) => !(a.slug in blogRedirects)).slice(0, limit);
}

// One published article by slug, or null if it doesn't exist / isn't published.
export async function getArticle(slug: string): Promise<BlogArticle | null> {
  const data = await feed<{ article?: BlogArticle }>(`/blog/articles/${encodeURIComponent(slug)}`);
  return data?.article ?? null;
}

// Site name, domain, and language - handy for the blog header and RSS feed.
export async function getMeta(): Promise<BlogMeta | null> {
  return feed<BlogMeta>(`/blog/meta`);
}

// A few other posts to show under an article ("Keep reading"). Newest first,
// excluding the one being viewed.
export async function getRelatedArticles(
  currentSlug: string,
  count = 3,
): Promise<BlogArticleSummary[]> {
  const articles = await getArticles(count + 1);
  return articles.filter((a) => a.slug !== currentSlug).slice(0, count);
}
