import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { ReleaseMedia } from "@/components/site/release-media";
import { breadcrumbLd, pageMetadata, releaseLd } from "@/lib/seo";
import { releases } from "@/content/releases";

export const metadata = pageMetadata({
  title: "Release notes",
  description: "What's new in each release of Cra.",
  path: "/release-notes",
});

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function ReleaseNotesPage() {
  return (
    <PageShell eyebrow="What's new" title="Release notes" lede="Every release of Cra, newest first. For the terse list of changes, see the changelog. Subscribe with RSS at /release-notes/feed.xml.">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Release notes", path: "/release-notes" }]),
          ...releases.map((r) => releaseLd(r.version, r.date, r.title, r.summary)),
        ]}
      />
      <div className="flex flex-col gap-[72px]">
        {releases.map((r) => (
          <article key={r.version} id={`v${r.version}`} className="article scroll-mt-[120px]">
            <p className="caption text-black/50">
              {r.version} · {dateFormat.format(new Date(r.date))}
            </p>
            <h2 className="!mt-[10px]">{r.title}</h2>
            <p>{r.summary}</p>
            {r.highlights.map((h) => (
              <section key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
                {h.media ? <ReleaseMedia media={h.media} /> : null}
              </section>
            ))}
            <p>
              <Link href={`/changelog#v${r.version}`}>All changes in {r.version}</Link>
            </p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
