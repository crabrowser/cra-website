import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { latest } from "@/content/releases";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/download", priority: 0.9, changeFrequency: "weekly" },
  { path: "/release-notes", priority: 0.8, changeFrequency: "weekly" },
  { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/shortcuts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/help", priority: 0.7, changeFrequency: "monthly" },
  { path: "/build", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/compatibility", priority: 0.6, changeFrequency: "monthly" },
  { path: "/design-notes", priority: 0.4, changeFrequency: "yearly" },
  { path: "/roadmap", priority: 0.6, changeFrequency: "monthly" },
  { path: "/brand", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(latest.date);
  return routes.map((r) => ({ url: `${site.url}${r.path}`, lastModified, changeFrequency: r.changeFrequency, priority: r.priority }));
}
