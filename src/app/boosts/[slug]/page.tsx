import { IntentLink } from "@/components/site/intent-link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/site/json-ld";
import { BeforeAfter } from "@/components/boosts/before-after";
import { CheckBadge, SiteIcon } from "@/components/boosts/boost-gallery";
import { OpenInCra } from "@/components/boosts/open-in-cra";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { shownStylesheet, summary } from "@/lib/boost-link";
import { boostLinks, boostList, siteName } from "@/content/boosts";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return boostList.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const b = boostList.find((x) => x.slug === slug);
  if (!b) return {};
  return pageMetadata({ title: `${b.name} for ${siteName(b.host)}`, description: b.about ?? `A Boost for ${b.host}.`, path: `/boosts/${b.slug}` });
}

const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function BoostPage({ params }: Params) {
  const { slug } = await params;
  const b = boostList.find((x) => x.slug === slug);
  if (!b) notFound();
  const site = siteName(b.host);
  const changes = summary(b);
  const more = boostList.filter((x) => x.host === b.host && x.slug !== b.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Cra", path: "/" },
            { name: "Boosts", path: "/boosts" },
            { name: `${b.name} for ${site}`, path: `/boosts/${b.slug}` },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-[1200px] flex-1 px-[16px] pt-[110px] pb-[100px] md:px-[20px] md:pt-[150px] md:pb-[150px]">
        <IntentLink href="/boosts" className="caption inline-flex items-center gap-[6px] text-black/50 transition-colors hover:text-black/85">
          <ArrowLeft aria-hidden className="size-[14px]" />
          Boosts
        </IntentLink>

        <div className="mt-[24px] grid gap-[32px] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-[56px]">
          <div className="flex min-w-0 flex-col gap-[24px]">
            <div className="flex flex-col gap-[14px]">
              <p className="flex items-center gap-[8px] text-[15px] text-black/55">
                <SiteIcon icon={b.icon} className="size-[20px]" />
                {site}
              </p>
              <h1 className="font-serif text-[44px] leading-[1.02] font-normal tracking-[-0.03em] md:text-[64px]">{b.name}</h1>
              <p className="p1-body max-w-[56ch] text-pretty text-black/60">{b.about}</p>
            </div>
            {b.pictures ? (
              <div className="flex flex-col gap-[8px]">
                <BeforeAfter slug={b.slug} name={b.name} />
                <p className="text-[13px] text-black/45">
                  {b.preview ? (
                    <>
                      Taken on{" "}
                      <a href={b.preview} target="_blank" rel="noreferrer noopener" className="underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
                        {new URL(b.preview).host.replace(/^www\./, "")}
                      </a>
                    </>
                  ) : null}
                  {b.check?.on ? ` on ${day(b.check.on)}` : null}
                  {["youtube.com", "reddit.com"].includes(b.host) ? ". Pictures from the page are blurred here." : "."}
                </p>
              </div>
            ) : null}
          </div>

          <aside className="flex flex-col gap-[28px] lg:pt-[8px]">
            <OpenInCra payload={b.payload} />
            <dl className="flex flex-col divide-y-[0.5px] divide-black/15 border-y-[0.5px] border-black/15 text-[14px]">
              <Row label="What it can do">
                Changes how {b.host} looks. No code runs.
              </Row>
              <Row label="Checked">
                <span className="flex flex-col items-start gap-[6px]">
                  <CheckBadge check={b.check} />
                  {b.check ? <span className="text-black/50">{b.check.works ? `Worked on ${day(b.check.on)}` : b.check.note}</span> : "Not yet"}
                </span>
              </Row>
              {b.by ? (
                <Row label="Made by">
                  <a href={boostLinks.profile(b.by)} target="_blank" rel="noreferrer" className="underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
                    @{b.by}
                  </a>
                </Row>
              ) : null}
              <Row label="Source">
                <a href={boostLinks.source(b.slug)} target="_blank" rel="noreferrer" className="font-mono text-[12px] underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
                  boosts/{b.slug}
                </a>
                {b.commit ? (
                  <>
                    {" "}
                    <a href={boostLinks.commit(b.commit)} target="_blank" rel="noreferrer" className="font-mono text-[12px] text-black/45 hover:text-black/85">
                      {b.commit}
                    </a>
                  </>
                ) : null}
              </Row>
              <Row label="Added">{day(b.added)}{b.updated !== b.added ? `, changed ${day(b.updated)}` : ""}</Row>
            </dl>
            <a href={boostLinks.change(b)} target="_blank" rel="noreferrer" className="text-[14px] text-black/55 underline decoration-black/25 underline-offset-[3px] hover:text-black/85">
              Stopped working, or should it change? Tell us on GitHub
            </a>
          </aside>
        </div>

        <section className="mt-[56px] max-w-[760px] md:mt-[80px]">
          <h2 className="h3-serif text-black/85">What it changes</h2>
          {changes.length ? (
            <ul className="mt-[14px] flex flex-wrap gap-[6px]">
              {changes.map((c) => (
                <li key={c} className="h-[28px] rounded-[20px] bg-light-grey px-[12px] text-[13px] leading-[28px] text-black/65">
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
          <details className="group mt-[20px] rounded-[14px] border-[0.5px] border-black/20 bg-white/60">
            <summary className="cursor-pointer list-none px-[18px] py-[14px] text-[14px] text-black/65 marker:hidden">
              <span className="group-open:hidden">Show the CSS Cra puts on {b.host}</span>
              <span className="hidden group-open:inline">Hide the CSS</span>
            </summary>
            <pre className="overflow-x-auto border-t-[0.5px] border-black/15 px-[18px] py-[16px] font-mono text-[12px] leading-[1.6] whitespace-pre text-black/75">
              {shownStylesheet(b)}
            </pre>
          </details>
        </section>

        {more.length ? (
          <section className="mt-[56px]">
            <h2 className="h3-serif text-black/85">More for {site}</h2>
            <ul className="mt-[14px] flex flex-wrap gap-[10px]">
              {more.map((m) => (
                <li key={m.slug}>
                  <IntentLink href={`/boosts/${m.slug}`} className="flex h-[40px] items-center rounded-full border-[0.5px] border-black/25 bg-white/60 px-[16px] text-[14px] text-black/75 hover:bg-black/5">
                    {m.name}
                  </IntentLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-[12px] py-[12px]">
      <dt className="text-black/45">{label}</dt>
      <dd className="text-black/80">{children}</dd>
    </div>
  );
}
