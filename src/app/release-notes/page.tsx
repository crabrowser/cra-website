import { ReleaseArticle, releaseCover, releaseDescription } from "@/components/site/release-article";
import { LegacyReleaseAnchor } from "@/components/site/legacy-release-anchor";
import { pageMetadata } from "@/lib/seo";
import { featured, releases, releaseSlug } from "@/content/releases";

const cover = releaseCover(featured);

// /release-notes is the newest release that isn't a hotfix; its own page is the canonical one.
export const metadata = pageMetadata({
  title: `${featured.version}: ${featured.title}`,
  description: releaseDescription(featured),
  path: `/release-notes/${releaseSlug(featured)}`,
  image: cover ? { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt } : undefined,
});

export default function ReleaseNotesPage() {
  return (
    <>
      <LegacyReleaseAnchor paths={Object.fromEntries(releases.map((r) => [r.version, `/release-notes/${releaseSlug(r)}`]))} />
      <ReleaseArticle release={featured} />
    </>
  );
}
