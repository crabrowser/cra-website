import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { latest } from "@/content/releases";
import { getArticles } from "./blog/_lib/spook";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/download", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features", priority: 0.8, changeFrequency: "weekly" },
  { path: "/release-notes", priority: 0.8, changeFrequency: "weekly" },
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

/** Site pages plus every Spook blog post, so one sitemap covers the lot. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date(latest.date);
  const posts = (await getArticles()).map((a) => ({
    url: `${site.url}/blog/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...routes.map((r) => ({ url: `${site.url}${r.path}`, lastModified, changeFrequency: r.changeFrequency, priority: r.priority })), ...posts];
}
