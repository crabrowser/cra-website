import { IntentLink } from "@/components/site/intent-link";
import { cn } from "cn";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { StatusPill } from "@/components/site/status-pill";
import { PillLinks, StatRow } from "@/components/site/visual-page";
import { OpenDetailsOnHash } from "@/components/site/open-details-on-hash";
import { releaseDate, releaseLede } from "@/components/site/release-article";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { releases, releaseSlug, type Release } from "@/content/releases";

export const metadata = pageMetadata({
  title: "Changelog",
  description: "Every change in every release of Cra, in one list.",
  path: "/changelog",
});

type Kind = keyof Release["changes"];

const sections: readonly { key: Kind; label: string; long: string; dot: string }[] = [
  { key: "added", label: "Added", long: "Things added", dot: "bg-[#4fbe7e]" },
  { key: "changed", label: "Changed", long: "Things changed", dot: "bg-[#3f6df5]" },
  { key: "fixed", label: "Fixed", long: "Fixes", dot: "bg-[#f0574f]" },
];

const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

/** Releases by month, newest first, as releases.ts already orders them. */
function byMonth() {
  const months: { label: string; releases: Release[] }[] = [];
  for (const r of releases) {
    const label = monthName.format(new Date(r.date));
    const last = months.at(-1);
    if (last?.label === label) last.releases.push(r);
    else months.push({ label, releases: [r] });
  }
  return months;
}

const count = (r: Release) => r.changes.added.length + r.changes.changed.length + r.changes.fixed.length;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** One release on the timeline: version and date, its headline and intro, its changes in a fold-out. */
function ReleaseEntry({ release: r, latest }: { release: Release; latest: boolean }) {
  const total = count(r);
  const hasClips = r.highlights.some((h) => h.media);
  return (
    <article
      id={`v${r.version}`}
      className="relative grid scroll-mt-[24px] gap-[12px] md:grid-cols-[152px_minmax(0,1fr)] md:gap-[56px]"
    >
      {/* The dot on the timeline's line, which the month draws at the column gap. */}
      <span aria-hidden className="absolute top-[14px] left-[176px] hidden size-[9px] rounded-full bg-black/30 ring-4 ring-background md:block" />
      <div className="flex flex-wrap items-baseline gap-x-[12px] gap-y-[6px] md:sticky md:top-[110px] md:flex-col md:items-start md:self-start">
        <a href={`#v${r.version}`} className="font-serif text-[30px] leading-none tracking-[-0.02em] text-black/85 tabular-nums hover:text-black md:text-[34px]">
          {r.version}
        </a>
        <time dateTime={r.date} className="caption whitespace-nowrap text-black/45">
          {releaseDate.format(new Date(r.date))}
        </time>
        {latest ? <StatusPill label="Latest" dot="bg-[#4fbe7e]" className="md:mt-[4px]" /> : null}
      </div>

      <div className="flex min-w-0 flex-col gap-[14px] rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[20px] md:p-[28px]">
        <h2 className="font-serif text-[26px] leading-[1.1] tracking-[-0.02em] text-balance text-black/85 md:text-[30px]">
          <span className="sr-only">{r.version}: </span>
          {r.title}
        </h2>
        <p className="text-[16px] leading-[1.55] text-pretty text-black/60">{releaseLede(r)}</p>

        <ul aria-label="Changes by kind" className="flex flex-wrap gap-[6px]">
          {sections.map((s) =>
            r.changes[s.key].length > 0 ? (
              <li key={s.key}>
                <StatusPill label={`${r.changes[s.key].length} ${s.label.toLowerCase()}`} dot={s.dot} />
              </li>
            ) : null,
          )}
        </ul>

        {total > 0 ? (
          <details open={latest} className="group border-y border-black/10">
            <summary className="relative flex min-h-[44px] cursor-pointer list-none items-center py-[10px] pl-[24px] text-[15px] leading-[24px] text-black/70 transition-colors hover:text-black [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="absolute top-1/2 left-0 size-[12px] -translate-y-1/2 transition-transform duration-200 group-open:rotate-45">
                <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-black/40" />
                <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-black/40" />
              </span>
              {total === 1 ? "The change" : `All ${plural(total, "change")}`}
            </summary>
            <div className="flex flex-col gap-[20px] pt-[6px] pb-[22px]">
              {sections.map((s) =>
                r.changes[s.key].length > 0 ? (
                  <section key={s.key} className="flex flex-col gap-[8px]">
                    <h3 className="caption flex items-center gap-[8px] text-black/45">
                      <span aria-hidden className={cn("size-[7px] rounded-full", s.dot)} />
                      {s.label}
                    </h3>
                    <ul className="flex flex-col gap-[7px] text-[15px] leading-[1.5] text-pretty text-black/65">
                      {r.changes[s.key].map((c) => (
                        <li
                          key={c}
                          className="relative pl-[18px] [overflow-wrap:anywhere] before:absolute before:top-[0.65em] before:left-[2px] before:size-[5px] before:rounded-full before:bg-black/20"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null,
              )}
            </div>
          </details>
        ) : null}

        <PillLinks
          className="mt-[2px]"
          links={[{ label: `Release notes for ${r.version}${hasClips ? ", with clips" : ""}`, href: `/release-notes/${releaseSlug(r)}` }]}
        />
      </div>
    </article>
  );
}

/** Every release as a timeline by month: counts up top, a version index, then each release with its changes folded. */
export default function ChangelogPage() {
  const months = byMonth();
  const totals = sections.map((s) => ({ ...s, n: releases.reduce((sum, r) => sum + r.changes[s.key].length, 0) }));
  const first = releases.at(-1);

  return (
    <PageShell
      width="wide"
      centered
      eyebrow="Changes"
      title="Changelog"
      lede="The short version. For the story behind each release, read the release notes."
    >
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Changelog", path: "/changelog" }])} />
      <OpenDetailsOnHash />

      <div className="flex flex-col gap-[56px] md:gap-[88px]">
        <StatRow
          className="mx-auto w-full max-w-[900px]"
          items={[
            { value: String(releases.length), label: first ? `Releases since ${releaseDate.format(new Date(first.date))}` : "Releases" },
            ...totals.map((t) => ({ value: String(t.n), label: t.long })),
          ]}
        />

        <nav aria-label="Versions" className="mx-auto flex w-full max-w-[900px] flex-col gap-[22px]">
          {months.map((m) => (
            <div key={m.label} className="flex flex-col gap-[10px]">
              <h2 className="caption text-black/45">
                {m.label} · {plural(m.releases.length, "release")}
              </h2>
              <ul className="flex flex-wrap gap-[6px]">
                {m.releases.map((r) => (
                  <li key={r.version}>
                    <IntentLink
                      href={`#v${r.version}`}
                      title={r.title}
                      className="flex h-[30px] items-center rounded-full bg-light-grey px-[12px] text-[14px] text-black/75 tabular-nums transition-colors hover:bg-[#e4e4e4] hover:text-black"
                    >
                      {r.version}
                    </IntentLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {months.map((m, mi) => (
          <section key={m.label} aria-label={m.label} className="flex flex-col gap-[28px] md:gap-[36px]">
            <div className="flex items-center gap-[16px]">
              <h2 className="font-serif text-[34px] leading-none tracking-[-0.02em] text-black/85 md:text-[44px]">{m.label}</h2>
              <span className="h-px flex-1 bg-black/10" />
              <span className="caption text-black/40">{plural(m.releases.length, "release")}</span>
            </div>
            <div className="relative flex flex-col gap-[36px] md:gap-[44px] md:before:absolute md:before:top-[18px] md:before:bottom-0 md:before:left-[180px] md:before:w-px md:before:bg-black/10">
              {m.releases.map((r, ri) => (
                <ReleaseEntry key={r.version} release={r} latest={mi === 0 && ri === 0} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
