import { ReleaseArticle, releaseCover, releaseDescription } from "@/components/site/release-article";
import { LegacyReleaseAnchor } from "@/components/site/legacy-release-anchor";
import { pageMetadata } from "@/lib/seo";
import { latest, releases, releaseSlug } from "@/content/releases";

const cover = releaseCover(latest);

// /release-notes is the newest release, as on Dia; its own page is the canonical one.
export const metadata = pageMetadata({
  title: `${latest.version}: ${latest.title}`,
  description: releaseDescription(latest),
  path: `/release-notes/${releaseSlug(latest)}`,
  image: cover ? { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt } : undefined,
});

export default function ReleaseNotesPage() {
  return (
    <>
      <LegacyReleaseAnchor paths={Object.fromEntries(releases.map((r) => [r.version, `/release-notes/${releaseSlug(r)}`]))} />
      <ReleaseArticle release={latest} />
    </>
  );
}
