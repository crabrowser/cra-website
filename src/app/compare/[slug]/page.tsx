import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta } from "@/components/site/guide";
import { BandHeading, MoreDetail, PillLinks } from "@/components/site/visual-page";
import { CompareTable } from "@/components/site/compare-table";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { comparePage, rivals, type Rival } from "@/content/compare";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rivals.map((r) => ({ slug: r.slug }));
}

const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const r = rivals.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMetadata({
    title: `Cra vs ${r.name}: which browser fits you`,
    description: `Cra and ${r.name} side by side: spaces, profiles, extensions, ad blocking, sync, streaming and AI, with where ${r.name} is the better pick. ${r.summary}`,
    path: `/compare/${r.slug}`,
  });
}

/** The questions people search with, answered from the same facts as the table. */
function questions(r: Rival) {
  return [
    { q: `Can I bring my tabs over from ${r.name}?`, a: r.moving },
    { q: `Can I keep ${r.name} while I try Cra?`, a: `Yes. Importing only reads ${r.name}’s files on your Mac, and Cra leaves ${r.name} as it is.` },
    {
      q: "Is Cra free?",
      a: "Yes. Cra is free and open source under the MIT licence, with no subscription and no paid tier. It is paid for by people who sponsor its development.",
    },
    {
      q: "Does Cra run on Windows?",
      a: "No. Cra is made for the Mac (macOS 14 or later, Apple silicon and Intel), with an app for iPhone and iPad.",
    },
  ];
}

/** Two hairline cards: when the other browser is the better pick, and when Cra is. */
function PickCards({ r }: { r: Rival }) {
  const card = (title: string, items: readonly string[], cra: boolean) => (
    <article className={`flex flex-col gap-[18px] rounded-[12px] border-[0.5px] p-[24px] md:p-[32px] ${cra ? "border-black/40 bg-white" : "border-black/20 bg-white/60"}`}>
      <h3 className="text-[20px] leading-[1.25] font-medium text-black/85 md:text-[22px]">{title}</h3>
      <ul className="flex flex-col gap-[12px]">
        {items.map((i) => (
          <li key={i} className="relative pl-[20px] text-[16px] leading-[1.5] text-pretty text-black/65 before:absolute before:top-[10px] before:left-0 before:size-[6px] before:rounded-full before:bg-black/25">
            {i}
          </li>
        ))}
      </ul>
    </article>
  );
  return (
    <div className="grid gap-[12px] md:grid-cols-2 md:gap-[20px]">
      {card(r.titles?.them ?? `Pick ${r.name} if`, r.pickThem, false)}
      {card(r.titles?.cra ?? "Pick Cra if", r.pickCra, true)}
    </div>
  );
}

function VsIcons({ r }: { r: Rival }) {
  return (
    <div className="flex items-center justify-center gap-[20px] md:gap-[32px]" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/mockups/browsers/${r.icon}.png`} alt="" width={88} height={88} className="size-[72px] md:size-[96px]" />
      <span className="font-serif text-[28px] text-black/35 italic md:text-[36px]">vs</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mockups/app-icons/segments.png" alt="" width={88} height={88} className="size-[72px] md:size-[96px]" />
    </div>
  );
}

export default async function ComparePage({ params }: Params) {
  const { slug } = await params;
  const r = rivals.find((x) => x.slug === slug);
  if (!r) notFound();
  const faq = questions(r);
  const others = rivals.filter((x) => x.slug !== r.slug);

  return (
    <PageShell eyebrow={comparePage.eyebrow} title={`Cra vs ${r.name}`} lede={r.summary} width="wide" centered>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Cra", path: "/" },
            { name: comparePage.eyebrow, path: "/compare" },
            { name: `Cra vs ${r.name}`, path: `/compare/${r.slug}` },
          ]),
          faqLd(faq),
        ]}
      />

      <div className="flex flex-col gap-[88px] md:gap-[120px]">
        <div className="mx-auto flex w-full max-w-[960px] flex-col gap-[48px] md:gap-[64px]">
          <VsIcons r={r} />
          <PickCards r={r} />
        </div>

        <section id="side-by-side" className="mx-auto flex w-full max-w-[960px] scroll-mt-[120px] flex-col items-center gap-[36px] md:gap-[56px]">
          <BandHeading
            title="Side by side"
            lede={`The same questions on every comparison page. ${r.name} was checked against version ${r.checked.version} on ${day(r.checked.date)}.`}
          />
          <div className="w-full">
            <CompareTable rival={r} />
          </div>
        </section>

        <section id="moving" className="mx-auto flex w-full max-w-[760px] scroll-mt-[120px] flex-col items-center gap-[24px] text-center">
          <BandHeading title={`Moving from ${r.name}`} lede={r.moving} />
          <PillLinks
            links={
              r.links ?? [
                { label: "How importing works", href: "/help#import" },
                { label: "Everything Cra can do", href: "/features" },
              ]
            }
            className="justify-center"
          />
        </section>

        <section id="questions" className="mx-auto flex w-full max-w-[760px] scroll-mt-[120px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading title="Questions" />
          <div className="border-t border-black/10">
            {faq.map((f) => (
              <MoreDetail key={f.q} summary={f.q}>
                <p>{f.a}</p>
              </MoreDetail>
            ))}
            <MoreDetail summary={`Where the facts about ${r.name} come from`}>
              <p>From {r.name}’s own pages where they exist. If something here is out of date, open an issue on GitHub and it gets fixed.</p>
              <ul className="flex flex-col gap-[6px]">
                {r.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} className="underline decoration-black/20 underline-offset-[3px] hover:decoration-black/60" rel="nofollow noopener" target="_blank">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </MoreDetail>
          </div>
        </section>

        <section id="others" className="flex flex-col items-center gap-[28px]">
          <BandHeading title="Other comparisons" />
          <PillLinks links={[{ label: "All comparisons", href: "/compare" }, ...others.map((o) => ({ label: `Cra vs ${o.name}`, href: `/compare/${o.slug}` }))]} className="max-w-[860px] justify-center" />
        </section>
      </div>

      <div className="mx-auto max-w-[760px]">
        <GuideCta
          heading="Try Cra beside it"
          body={`Import from ${r.name} on first launch and keep both while you decide.`}
          link={{ label: "Everything Cra can do", href: "/features" }}
          place="compare"
        />
        <p className="mt-[28px] text-center text-[13px] text-pretty text-black/40">
          {r.owner ? `${r.name} is a trademark of ${r.owner}. ` : ""}Cra is an independent project and is not affiliated with {r.name}.
        </p>
      </div>
    </PageShell>
  );
}
