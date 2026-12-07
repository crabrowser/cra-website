/**
 * Blog posts (from Spook) that a site page has replaced. Each slug answers with a permanent redirect to
 * its page (next.config.ts), and drops out of the blog index, "Keep reading", RSS and the sitemap
 * (getArticles), so the two never compete for the same searches.
 */
export const blogRedirects: Record<string, string> = {
  // "Is Arc shutting down?": /arc-shutting-down has the dates, the FAQ markup and the footer link, and
  // the post had 1 view and 0 Google impressions between 1 Nov and 5 Dec.
  "is-arc-browser-shutting-down-yes-on-22-december-2026": "/arc-shutting-down",
};
