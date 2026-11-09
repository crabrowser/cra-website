import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleaseArticle, releaseCover, releaseDescription } from "@/components/site/release-article";
import { pageMetadata } from "@/lib/seo";
import { releases, releaseSlug } from "@/content/releases";

// Every release is built ahead; any other slug is a 404. Version-only links
// (/release-notes/0.1.37) are redirects in next.config.ts.

// Each release page is prerendered from generateStaticParams, so the slug is
// known at build time; only the never-used fallback for unknown slugs would
// block, which the instant-navigation check can't tell apart.
export const instant = false;

const releaseFor = (slug: string) => releases.find((r) => releaseSlug(r) === slug);

export function generateStaticParams() {
  return releases.map((r) => ({ slug: releaseSlug(r) }));
}

export async function generateMetadata({ params }: PageProps<"/release-notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = releaseFor(slug);
  if (!release) return { title: "Release not found" };
  const cover = releaseCover(release);
  return pageMetadata({
    title: `${release.version}: ${release.title}`,
    description: releaseDescription(release),
    path: `/release-notes/${releaseSlug(release)}`,
    image: cover ? { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt } : undefined,
  });
}

export default async function ReleasePage({ params }: PageProps<"/release-notes/[slug]">) {
  const { slug } = await params;
  const release = releaseFor(slug);
  if (!release) notFound();
  return <ReleaseArticle release={release} />;
}
