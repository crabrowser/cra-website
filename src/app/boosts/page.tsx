import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Section } from "@/components/site/section";
import { JsonLd } from "@/components/site/json-ld";
import { BoostGallery } from "@/components/boosts/boost-gallery";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { boostLinks, boostList, boostSites, boostsPage } from "@/content/boosts";

export const metadata = pageMetadata({
  title: "Boosts",
  description: "Small changes to the sites you use: hide YouTube Shorts, widen GitHub, read Hacker News at night. Open one in Cra and keep what works.",
  path: "/boosts",
});

export default function BoostsPage() {
  const working = boostList.filter((b) => b.check?.works).length;
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Boosts", path: "/boosts" }])]} />
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] md:pt-[170px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-[20px] text-center">
          <p className="caption text-black/50">{boostsPage.eyebrow}</p>
          <h1 className="mt-[16px] font-serif text-[52px] leading-[1] font-normal tracking-[-0.035em] text-balance md:text-[88px]">{boostsPage.title}</h1>
          <p className="p2-body lg:p1-body mt-[24px] max-w-[52ch] text-pretty text-black/60">{boostsPage.lede}</p>
          <div className="mt-[32px] flex flex-wrap justify-center gap-[10px]">
            <ExternalButton href={boostLinks.guide} dark>
              {boostsPage.send}
            </ExternalButton>
            <ExternalButton href={boostLinks.requests}>{boostsPage.ask}</ExternalButton>
          </div>
          <dl className="mt-[32px] flex divide-x-[0.5px] divide-black/20 rounded-[30px] border-[0.5px] border-black/20 bg-white/50">
            {[
              [boostList.length, "boosts"],
              [boostSites.length, "sites"],
              [working, "checked"],
            ].map(([n, label]) => (
              <div key={label} className="flex items-baseline gap-[6px] px-[14px] py-[10px] md:gap-[8px] md:px-[24px]">
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-[22px] leading-none md:text-[26px]">{n}</dd>
                <span aria-hidden className="caption text-[10px] whitespace-nowrap text-black/45 md:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </dl>
        </div>

        <Section className="!mt-[40px] md:!mt-[64px]">
          <h2 className="sr-only">{boostsPage.galleryHeading}</h2>
          <BoostGallery boosts={boostList} />
        </Section>

        <Section>
          <div className="rounded-[20px] border border-dashed border-black/25 p-[24px] md:p-[48px]">
            <h2 className="h2-display max-w-[16ch]">{boostsPage.rules.heading}</h2>
            <p className="p2-body lg:p1-body mt-[16px] max-w-[52ch] text-black/60">{boostsPage.rules.lede}</p>
            <dl className="mt-[32px] grid gap-[24px] md:grid-cols-2 md:gap-[32px]">
              {boostsPage.rules.points.map((p) => (
                <div key={p.title} className="flex flex-col gap-[8px] border-t-[0.5px] border-black/20 pt-[16px]">
                  <dt className="h3-serif text-black/85">{p.title}</dt>
                  <dd className="p2-body text-pretty text-black/60">{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section className="mb-[100px] md:mb-[150px]">
          <h2 className="h2-display mx-auto max-w-[18ch] text-center">{boostsPage.sendHeading}</h2>
          <ol className="mt-[32px] grid gap-[20px] md:mt-[48px] md:grid-cols-3">
            {boostsPage.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-[12px] rounded-[14px] border-[0.5px] border-black/25 bg-white/60 p-[24px]">
                <span className="font-mono text-[12px] text-black/40">0{i + 1}</span>
                <h3 className="h3-serif text-black/85">{s.title}</h3>
                <p className="p2-body text-pretty text-black/60">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-[32px] flex flex-wrap justify-center gap-[10px]">
            <ExternalButton href={boostLinks.guide} dark>
              Read the guide
            </ExternalButton>
            <ExternalButton href={boostLinks.folder}>See every Boost on GitHub</ExternalButton>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

function ExternalButton({ href, dark = false, children }: { href: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={
        dark
          ? "flex h-[44px] items-center gap-[6px] rounded-full bg-black px-[20px] text-[15px] text-white transition-colors hover:bg-black/80"
          : "flex h-[44px] items-center gap-[6px] rounded-full border-[0.5px] border-black/25 bg-white/60 px-[20px] text-[15px] text-black/75 transition-colors hover:bg-black/5"
      }
    >
      {children}
      <ArrowUpRight aria-hidden className="size-[16px] opacity-60" />
    </a>
  );
}
