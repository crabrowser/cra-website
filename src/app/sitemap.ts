import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { latest, releases, releaseSlug } from "@/content/releases";
import { boostList } from "@/content/boosts";
import { getArticles } from "./blog/_lib/spook";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/download", priority: 0.9, changeFrequency: "weekly" },
  { path: "/iphone", priority: 0.8, changeFrequency: "weekly" },
  { path: "/features", priority: 0.8, changeFrequency: "weekly" },
  { path: "/arc-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/move-from-arc", priority: 0.8, changeFrequency: "monthly" },
  { path: "/love", priority: 0.6, changeFrequency: "weekly" },
  { path: "/boosts", priority: 0.7, changeFrequency: "weekly" },
  { path: "/agents", priority: 0.7, changeFrequency: "monthly" },
  { path: "/release-notes/all", priority: 0.5, changeFrequency: "weekly" },
  { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/shortcuts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/help", priority: 0.7, changeFrequency: "monthly" },
  { path: "/build", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/design-notes", priority: 0.4, changeFrequency: "yearly" },
  { path: "/roadmap", priority: 0.6, changeFrequency: "monthly" },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/brand", priority: 0.3, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
];

/**
 * Site pages, one page per release, plus every Spook blog post, so one sitemap
 * covers the lot. /release-notes itself is left out: it shows the newest release
 * and names that release's page as canonical, and a sitemap lists canonical URLs only.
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
    ...routes.map((r) => ({ url: `${site.url}${r.path}`, lastModified, changeFrequency: r.changeFrequency, priority: r.priority })),
    ...releasePages,
    ...boostList.map((b) => ({ url: `${site.url}/boosts/${b.slug}`, lastModified: new Date(b.updated), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...posts,
  ];
}
