import { IntentLink } from "@/components/site/intent-link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/site/container";
import { JsonLd } from "@/components/site/json-ld";
import { ReleaseMedia } from "@/components/site/release-media";
import { BenchmarkGrid } from "@/components/sections/benchmarks";
import { ReleaseSinceGrid } from "@/components/sections/release-since-cards";
import { ReleaseSlider, type ReleaseSlide } from "@/components/site/release-slider";
import { SponsorList } from "@/components/site/sponsor-wall";
import { Avatars, avatarSheet } from "@/components/site/avatars";
import { peopleIn } from "@/content/people";
import { avatarPath } from "@/lib/avatar";
import { breadcrumbLd, releaseLd } from "@/lib/seo";
import { site } from "@/content/site";
import { discordCopy } from "@/content/discord";
import { DiscordIcon } from "@/components/site/logo";
import { ShareArc } from "@/components/site/share-arc";
import { patchesOf, releases, releaseSlug, sponsorThanks, type Release } from "@/content/releases";

export const releaseDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

type Highlight = Release["highlights"][number];

const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z“"⌘⇧⌃])/);
const isThanks = (sentence: string) => /^Thank(s| you)\b/.test(sentence);

/** The summary's first sentence, for meta descriptions; the whole summary runs to a paragraph. */
export function releaseDescription(release: Release) {
  const first = release.summary.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? release.summary;
  return first.length > 220 ? `${first.slice(0, 217).trimEnd()}…` : first;
}

/**
 * The page's intro, kept short: `lede`, or the summary's first two sentences,
 * stopping at its "Also new" and leaving the thank-yous for the end.
 */
export function releaseLede(release: Release) {
  if (release.lede) return release.lede;
  const lede: string[] = [];
  for (const s of sentences(release.summary).filter((s) => !isThanks(s))) {
    if (lede.length && (/^Also\b/.test(s) || (lede.join(" ") + s).length > 300)) break;
    lede.push(s);
    if (lede.length === 2) break;
  }
  return lede.join(" ");
}

/** The summary's thank-you sentences, for the credits at the end of the page. */
const releaseThanks = (release: Release) => sentences(release.summary).filter(isThanks);

/** A highlight's prose without its "Thank you, X, for #N." line, which becomes the credit beside it. */
function splitCredit(body: string | undefined) {
  if (!body) return { text: undefined, credit: undefined };
  const all = sentences(body);
  const credit = all.filter(isThanks);
  return {
    text: all.filter((s) => !isThanks(s)).join(" ") || undefined,
    credit: credit.length ? credit.map((s) => s.replace(/^Thank(s| you),?\s*/, "").replace(/\.$/, "")).join("; ") : undefined,
  };
}

/** The first clip's poster or the first still, for cards and social previews. */
export function releaseCover(release: Release) {
  const media = release.highlights.find((h) => h.media)?.media;
  if (!media) return null;
  const src = media.poster ?? (media.src.endsWith(".mp4") ? null : media.src);
  return src ? { src, alt: media.alt, width: media.width, height: media.height } : null;
}

function slide(release: Release): ReleaseSlide {
  const cover = releaseCover(release);
  return {
    href: `/release-notes/${releaseSlug(release)}`,
    version: release.version,
    date: releaseDate.format(new Date(release.date)),
    title: release.title,
    cover: cover && { src: cover.src, width: cover.width, height: cover.height },
  };
}

/** The header painting: cobalt paint, its own for each release, in a tilted white frame mostly above the page's top edge. */
function ReleaseHero({ release }: { release: Release }) {
  return (
    <div aria-hidden className="relative h-[110px] [container-type:inline-size] md:h-[190px]">
      <div className="absolute inset-x-[2%] bottom-0 -rotate-[1.54deg] border-[max(10px,1.6cqw)] border-true-white bg-true-white shadow-[0_31px_18px_rgba(0,0,0,0.08)] md:shadow-[0_60px_50px_-10px_rgba(0,0,0,0.12)]">
        <div className="relative aspect-[1520/968] overflow-hidden">
          <Paint seed={release.version} />
        </div>
      </div>
    </div>
  );
}

/** A small deterministic random source, so a release's paint is the same on every build. */
function seeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const blobs = ["bg-hero-deep/75", "bg-hero-deep/60", "bg-[#6d8bff]/55", "bg-[#9db0ff]/50", "bg-[#1a2a9e]/45"];

/** Cobalt paint, the landing hero's dapple held still; `seed` moves the strokes so each release gets its own. */
function Paint({ seed }: { seed: string }) {
  const random = seeded(seed);
  const at = (min: number, max: number) => `${(min + random() * (max - min)).toFixed(1)}%`;
  return (
    <div aria-hidden className="bg-grain absolute inset-0 overflow-hidden bg-hero">
      {blobs.map((tone) => (
        <div
          key={tone}
          className={`absolute rounded-[50%] blur-[clamp(30px,6cqw,80px)] ${tone}`}
          style={{ left: at(-20, 70), top: at(-25, 65), width: at(35, 65), height: at(40, 75), rotate: `${Math.round(random() * 180)}deg` }}
        />
      ))}
    </div>
  );
}

const featureTitle = "font-serif text-[40px] leading-[1.12] tracking-[-0.03em] text-black md:text-[clamp(40px,5vw,70px)]";
const bodyText = "text-[18px] leading-[1.45] tracking-[-0.01em] text-black/85 md:text-[20px]";

function Items({ items, version, className }: { items: readonly string[]; version: string; className?: string }) {
  return (
    <ul className={`flex list-disc flex-col gap-[10px] pl-[1.2em] marker:text-black/30 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item}>
          {item}
          <Avatars people={peopleIn(item)} version={version} size={18} className="ml-[6px] -translate-y-[1px]" />
        </li>
      ))}
    </ul>
  );
}

function Credit({ credit, version, className }: { credit: string; version: string; className?: string }) {
  return (
    <div className={className}>
      <p className="caption !text-[11px] text-black md:!text-[12px]">Thank you</p>
      <div className="mt-[14px] flex items-center gap-x-[12px]">
        <Avatars people={peopleIn(credit)} version={version} size={40} />
        <p className="text-[16px] leading-[1.4] text-black/70">{credit}</p>
      </div>
    </div>
  );
}

/**
 * A highlight as a feature: big title, its clip on paint, text and
 * credit under it. A headline story named like the release skips its title.
 */
function Feature({ highlight, untitled, version }: { highlight: Highlight; untitled?: boolean; version: string }) {
  const { text, credit } = splitCredit(highlight.body);
  return (
    <section className={untitled ? "mt-[64px] md:mt-[96px]" : "mt-[110px] md:mt-[180px]"}>
      <h2 className={untitled ? "sr-only" : `${featureTitle} max-w-[12em] text-balance`}>{highlight.title}</h2>
      {highlight.media ? (
        <div className="relative mt-[32px] aspect-[4/3] w-full overflow-hidden rounded-[16px] [container-type:size] md:mt-[56px] md:aspect-[11/7] md:w-[86%] md:rounded-[30px]">
          <Paint seed={highlight.title} />
          <div className="absolute inset-0 flex items-center justify-center">
            <ReleaseMedia media={highlight.media} fit="stage" />
          </div>
        </div>
      ) : null}
      {highlight.benchmarks ? (
        <div className="mt-[32px] md:mt-[56px]">
          {highlight.benchmarks === "since" ? <ReleaseSinceGrid version={version} /> : <BenchmarkGrid />}
        </div>
      ) : null}
      <div className={`${untitled && !highlight.media ? "" : "mt-[28px] md:mt-[44px]"} grid gap-y-[28px] md:grid-cols-11 md:gap-x-[24px]`}>
        <div className={`md:col-span-5 ${bodyText}`}>
          {text ? <p>{text}</p> : null}
          {highlight.items ? <Items items={highlight.items} version={version} className={text ? "mt-[14px]" : undefined} /> : null}
        </div>
        {credit ? <Credit credit={credit} version={version} className="md:col-span-4 md:col-start-7 md:pt-[4px]" /> : null}
      </div>
    </section>
  );
}

/** Highlights without a clip, as "What else is new": title on the left, the story and its credit on the right. */
function WhatElse({ highlights, version }: { highlights: readonly Highlight[]; version: string }) {
  return (
    <section className="mt-[120px] md:mt-[200px]">
      <h2 className={`${featureTitle} md:text-center`}>What else is new</h2>
      <ul className="mt-[36px] md:mt-[72px]">
        {highlights.map((h) => {
          const { text, credit } = splitCredit(h.body);
          return (
            <li
              key={h.title}
              className="border-b border-[#e3e5ec] py-[22px] last:border-b-0 md:grid md:grid-cols-11 md:gap-x-[24px] md:py-[clamp(28px,2.6vw,42px)] md:first:pt-0"
            >
              <h3 className="text-[20px] leading-[1.35] tracking-[-0.02em] text-black md:col-span-5 md:text-[25px]">{h.title}</h3>
              <div className="mt-[10px] text-[16px] leading-[1.5] text-black/80 md:col-span-5 md:col-start-6 md:mt-[3px] md:text-[17px]">
                {text ? <p>{text}</p> : null}
                {h.items ? <Items items={h.items} version={version} className={text ? "mt-[12px]" : undefined} /> : null}
                {credit ? (
                  <p className="mt-[14px] flex items-center gap-x-[10px] text-[15px] text-black/55">
                    <Avatars people={peopleIn(credit)} version={version} size={28} />
                    <span>Thank you, {credit}.</span>
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * The release's sponsors, first thing under the title: the thank-you and their
 * avatars, the way /support shows them. Credits for work stay at the end.
 */
function ReleaseSponsors({ release, sponsors }: { release: Release; sponsors: NonNullable<Release["sponsors"]> }) {
  return (
    <aside aria-label="Sponsors" className="mt-[48px] text-center md:mt-[64px]">
      <p className="mx-auto max-w-[540px] text-[17px] leading-[1.45] text-pretty text-black/75 md:text-[19px]">
        {sponsorThanks(release)}
      </p>
      <SponsorList
        sponsors={sponsors.map((s) => ({
          login: s.login,
          name: s.name,
          avatar: avatarPath(s.login),
          company: false,
        }))}
        size={56}
        sheet={avatarSheet(release.version)}
      />
    </aside>
  );
}

/** One release as its own page, with the releases before it in a slider. */
export function ReleaseArticle({ release }: { release: Release }) {
  const index = releases.indexOf(release);
  const path = `/release-notes/${releaseSlug(release)}`;
  const past = releases.slice(index + 1);
  // Highlights with a clip are features, and so are the first one and any marked `lead`, the headline stories.
  const isFeature = (h: Highlight, i: number) => Boolean(h.media) || i === 0 || Boolean(h.lead);
  const features = release.highlights.filter(isFeature);
  const others = release.highlights.filter((h, i) => !isFeature(h, i));
  const thanks = releaseThanks(release);
  // Everyone the release credits anywhere on the page, for the avatar wall at the end.
  const contributors = peopleIn(
    release.summary,
    ...release.highlights.flatMap((h) => [h.body, ...(h.items ?? [])]),
  );

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 overflow-x-clip pb-[100px]">
        <JsonLd
          data={[
            breadcrumbLd([
              { name: "Cra", path: "/" },
              { name: "Release notes", path: "/release-notes" },
              { name: release.version, path },
            ]),
            releaseLd(release.version, release.date, release.title, release.summary, path),
          ]}
        />
        <ReleaseHero release={release} />

        <Container>
          <header className="mt-[72px] flex flex-col items-center text-center md:mt-[92px]">
            <p className="caption flex flex-wrap items-center justify-center gap-x-[12px] gap-y-[6px] !text-[11px] text-black md:!text-[13px]">
              <span>Cra {release.version}</span>
              <span aria-hidden className="size-[3px] rounded-full bg-black" />
              <span>{releaseDate.format(new Date(release.date))}</span>
            </p>
            <h1 className="mt-[22px] max-w-[8.5em] font-serif text-[clamp(48px,7.06vw,112px)] leading-[1.02] tracking-[-0.04em] text-balance text-black">
              {release.title}
            </h1>
            <p className="mt-[28px] max-w-[540px] text-[19px] leading-[1.4] tracking-[-0.02em] text-pretty text-black/85 md:mt-[36px] md:text-[22px]">
              {releaseLede(release)}
            </p>
            {patchesOf(release).map((patch) => (
              <p key={patch.version} className="mt-[18px] max-w-[540px] text-[15px] leading-[1.5] text-pretty text-black/60 md:text-[17px]">
                {releaseLede(patch)}{" "}
                <IntentLink href={`/release-notes/${releaseSlug(patch)}`} className="underline decoration-black/30 underline-offset-[3px] hover:decoration-current">
                  Cra {patch.version}
                </IntentLink>
              </p>
            ))}
          </header>

          {release.sponsors?.length ? <ReleaseSponsors release={release} sponsors={release.sponsors} /> : null}

          {features.map((h) => (
            <Feature key={h.title} highlight={h} untitled={h.title === release.title} version={release.version} />
          ))}

          {others.length ? <WhatElse highlights={others} version={release.version} /> : null}

          {thanks.length || contributors.length ? (
            <section className="mx-auto mt-[100px] max-w-[720px] text-center md:mt-[150px]">
              <p className="caption !text-[11px] text-black md:!text-[12px]">Thank you</p>
              {contributors.length ? (
                <SponsorList
                  sponsors={contributors.map((p) => ({ login: p.login, name: p.name, avatar: avatarPath(p.login), company: false }))}
                  size={48}
                  sheet={avatarSheet(release.version)}
                />
              ) : null}
              <p className="mt-[24px] text-[17px] leading-[1.55] text-pretty text-black/75 md:text-[19px]">{thanks.join(" ")}</p>
              <p className="mt-[18px] text-[15px] text-black/55">
                Cra is free and made in the open.{" "}
                <a href={site.sponsorUrl} target="_blank" rel="noreferrer" className="underline decoration-black/30 underline-offset-[3px] hover:text-black">
                  Sponsor Cra
                </a>
              </p>
            </section>
          ) : null}

          <p className={`mt-[72px] md:mt-[100px] ${bodyText}`}>
            For every change in {release.version}, see the{" "}
            <IntentLink href={`/changelog#v${release.version}`} className="underline decoration-black/30 underline-offset-[3px] hover:decoration-current">
              changelog
            </IntentLink>
            .
          </p>
          <p className={`mt-[18px] flex flex-wrap items-center gap-x-[8px] ${bodyText}`}>
            <DiscordIcon className="size-[18px] text-[#5865f2]" />
            <span>{discordCopy.releaseLine.lead}</span>
            <a href={site.discordUrl} target="_blank" rel="noreferrer" className="underline decoration-black/30 underline-offset-[3px] hover:decoration-current">
              {discordCopy.releaseLine.link}
            </a>
          </p>
          <ShareArc place="release-notes" className={`mt-[18px] ${bodyText}`} />
        </Container>

        {past.length > 0 ? (
          <ReleaseSlider title="Past releases" slides={past.map(slide)} />
        ) : (
          <ReleaseSlider title="Newer releases" slides={releases.slice(0, index).reverse().map(slide)} />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
