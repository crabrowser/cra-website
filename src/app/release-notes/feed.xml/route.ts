import { releases, releaseSlug, sponsorThanks } from "@/content/releases";
import { site } from "@/content/site";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 feed of releases, newest first. */
export function GET() {
  const items = releases
    .map((r) => {
      const highlight = (h: (typeof r.highlights)[number]) =>
        [`${h.title}:${h.body ? ` ${h.body}` : ""}`, ...(h.items ?? []).map((item) => `- ${item}`)].join("\n");
      const body = [sponsorThanks(r), r.summary, ...r.highlights.map(highlight)].filter(Boolean).join("\n\n");
      return `    <item>
      <title>${escape(`${site.name} ${r.version}: ${r.title}`)}</title>
      <link>${site.url}/release-notes/${releaseSlug(r)}</link>
      <guid isPermaLink="false">${site.name.toLowerCase()}-${r.version}</guid>
      <pubDate>${new Date(r.date).toUTCString()}</pubDate>
      <description>${escape(body)}</description>
    </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} release notes`)}</title>
    <link>${site.url}/release-notes</link>
    <atom:link href="${site.url}/release-notes/feed.xml" rel="self" type="application/rss+xml"/>
    <description>${escape(`New releases of ${site.name}, a native macOS browser.`)}</description>
    <language>en</language>
    <lastBuildDate>${new Date(releases[0].date).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
