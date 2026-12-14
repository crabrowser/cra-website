import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { latest, releases, releaseSlug } from "@/content/releases";
import { boostList } from "@/content/boosts";
import { getArticles } from "./blog/_lib/spook";
import { sitemapRoutes } from "@/lib/sitemap-routes";
import { rivals } from "@/content/compare";

/**
 * Site pages (src/lib/sitemap-routes.ts), one page per release, one per browser comparison, plus every Spook blog
 * post, so one sitemap covers the lot.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date(latest.date);
  const posts = (await getArticles()).map((a) => ({
    url: `${site.url}/blog/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const releasePages = releases.map((r) => ({
    url: `${site.url}/release-notes/${releaseSlug(r)}`,
    lastModified: new Date(r.date),
    changeFrequency: "yearly" as const,
    priority: r === latest ? 0.8 : 0.5,
  }));
  return [
    ...sitemapRoutes.map((r) => ({
      url: `${site.url}${r.path}`,
      ...(r.followsReleases ? { lastModified } : {}),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...releasePages,
    ...rivals.map((r) => ({ url: `${site.url}/compare/${r.slug}`, lastModified: new Date(r.checked.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...boostList.map((b) => ({ url: `${site.url}/boosts/${b.slug}`, lastModified: new Date(b.updated), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...posts,
  ];
}
