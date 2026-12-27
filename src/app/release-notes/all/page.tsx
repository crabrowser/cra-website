import { IntentLink } from "@/components/site/intent-link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { releaseDate } from "@/components/site/release-article";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { releases, releaseSlug } from "@/content/releases";

export const metadata = pageMetadata({
  title: "All releases",
  description: "Every release of Cra, newest first, each with its own release notes.",
  path: "/release-notes/all",
});

export default function AllReleasesPage() {
  return (
    <PageShell
      eyebrow="Release notes"
      title="All releases"
      lede="Every release of Cra, newest first. Each one has its own page; the changelog has the short version. Subscribe with RSS at /release-notes/feed.xml."
    >
      <JsonLd
        data={breadcrumbLd([
          { name: "Cra", path: "/" },
          { name: "Release notes", path: "/release-notes" },
          { name: "All releases", path: "/release-notes/all" },
        ])}
      />
      <ol className="border-t border-black/10">
        {releases.map((r) => (
          <li key={r.version} className="border-b border-black/10">
            <IntentLink
              href={`/release-notes/${releaseSlug(r)}`}
              className="group grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-x-[16px] gap-y-[4px] py-[18px] sm:grid-cols-[88px_minmax(0,1fr)_auto]"
            >
              <span className="caption text-black/50">{r.version}</span>
              <span className="font-serif text-[22px] leading-[1.25] tracking-[-0.01em] text-pretty text-black/80 underline decoration-transparent underline-offset-[4px] transition-colors group-hover:decoration-black/30">
                {r.title}
              </span>
              <span className="caption col-start-2 text-black/40 sm:col-start-3">{releaseDate.format(new Date(r.date))}</span>
            </IntentLink>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
