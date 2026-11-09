import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { releases, releaseSlug } from "@/content/releases";

export const metadata = pageMetadata({
  title: "Changelog",
  description: "Every change in every release of Cra, in one list.",
  path: "/changelog",
});

const sections = [
  ["added", "Added"],
  ["changed", "Changed"],
  ["fixed", "Fixed"],
] as const;

export default function ChangelogPage() {
  return (
    <PageShell eyebrow="Changes" title="Changelog" lede="The short version. For the story behind each release, read the release notes.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Changelog", path: "/changelog" }])} />
      <div className="flex flex-col gap-[56px]">
        {releases.map((r) => (
          <article key={r.version} id={`v${r.version}`} className="article scroll-mt-[120px]">
            <h2 className="!mt-0 flex flex-wrap items-baseline gap-x-4">
              <span>{r.version}</span>
              <span className="caption text-black/50">{r.date}</span>
            </h2>
            {sections.map(([key, label]) =>
              r.changes[key].length > 0 ? (
                <section key={key}>
                  <h3>{label}</h3>
                  <ul>
                    {r.changes[key].map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </section>
              ) : null,
            )}
            <p>
              <Link href={`/release-notes/${releaseSlug(r)}`}>
                Release notes for {r.version}
                {r.highlights.some((h) => h.media) ? ", with clips" : null}
              </Link>
            </p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
