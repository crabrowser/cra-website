import type { MetadataRoute } from "next";

/**
 * The site's own pages in sitemap.xml. `followsReleases` marks pages whose content changes with each
 * release (they take the newest release's date as their lastmod); the rest carry no lastmod, because a
 * date that moves on every release while the page doesn't teaches Google to ignore lastmod everywhere,
 * the release pages' true dates included. sitemap-routes.test.ts fails when a page isn't listed here.
 */
export const sitemapRoutes: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  followsReleases?: true;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", followsReleases: true },
  { path: "/download", priority: 0.9, changeFrequency: "weekly", followsReleases: true },
  { path: "/iphone", priority: 0.8, changeFrequency: "weekly" },
  { path: "/features", priority: 0.8, changeFrequency: "weekly", followsReleases: true },
  { path: "/arc-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/arc-shutting-down", priority: 0.8, changeFrequency: "monthly" },
  { path: "/move-from-arc", priority: 0.8, changeFrequency: "monthly" },
  { path: "/compare", priority: 0.7, changeFrequency: "monthly" },
  { path: "/benchmarks", priority: 0.6, changeFrequency: "monthly" },
  { path: "/love", priority: 0.6, changeFrequency: "weekly" },
  { path: "/boosts", priority: 0.7, changeFrequency: "weekly" },
  { path: "/agents", priority: 0.7, changeFrequency: "monthly" },
  { path: "/release-notes/all", priority: 0.5, changeFrequency: "weekly", followsReleases: true },
  { path: "/changelog", priority: 0.6, changeFrequency: "weekly", followsReleases: true },
  { path: "/shortcuts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/help", priority: 0.7, changeFrequency: "monthly" },
  { path: "/build", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/design-notes", priority: 0.4, changeFrequency: "yearly" },
  { path: "/roadmap", priority: 0.6, changeFrequency: "monthly", followsReleases: true },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/brand", priority: 0.3, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
];

/**
 * Pages deliberately left out: /release-notes names the newest release's own page as canonical (a
 * sitemap lists canonical URLs only), and pages with `noIndex: true` are found by reading their source.
 */
export const sitemapExcluded = ["/release-notes"];
