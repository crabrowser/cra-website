import { Download, ListOrdered } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta } from "@/components/site/guide";
import { ArtCard, BandHeading, FactGrid, MoreDetail, PillLinks, Rich, StepRow, type Icon } from "@/components/site/visual-page";
import { FeatureArt } from "@/components/mockups/feature-art";
import { DataFolderArt } from "@/components/mockups/alternative-art";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { arcShutdown as page } from "@/content/arc-guides";
import { arc } from "@/content/site";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/arc-shutting-down" });

const icons: Record<(typeof page.choices.items)[number]["icon"], Icon> = {
  export: ListOrdered,
  cra: Download,
};

/** The sunset's dates as one hairline list: the date on the left, what happens on the right. */
function Dates() {
  return (
    <ol className="w-full divide-y-[0.5px] divide-black/10 overflow-hidden rounded-[14px] border-[0.5px] border-black/20 bg-white/70">
      {page.dates.rows.map((row) => (
        <li key={row.date} className="grid gap-[4px] px-[16px] py-[16px] md:grid-cols-[200px_minmax(0,1fr)] md:gap-[24px] md:px-[28px] md:py-[18px]">
          <span className="text-[16px] leading-[1.35] font-medium text-black/85 tabular-nums md:text-[17px]">{row.date}</span>
          <span className="text-[15px] leading-[1.5] text-pretty text-black/60 md:text-[16px]">{row.body}</span>
        </li>
      ))}
    </ol>
  );
}

/** For people searching what happened to Arc: the dates, where their data is, and the ways to get it back. */
export default function ArcShuttingDownPage() {
  const { dates, data, choices, cra } = page;
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/arc-shutting-down" }]), faqLd(page.faq)]} />

      <div className="flex flex-col gap-[88px] md:gap-[140px]">
        <section id="dates" className="mx-auto flex w-full max-w-[960px] scroll-mt-[120px] flex-col items-center gap-[36px] md:gap-[56px]">
          <BandHeading title={dates.title} lede={dates.lede} />
          <Dates />
          <PillLinks links={[page.source]} className="justify-center" />
        </section>

        <StepRow id="your-data" title={data.title} art={<ArtCard><DataFolderArt app="Arc" /></ArtCard>}>
          {data.paragraphs.map((p) => (
            <p key={p}><Rich text={p} /></p>
          ))}
        </StepRow>

        <section id="choices" className="flex scroll-mt-[120px] flex-col items-center gap-[36px] md:gap-[56px]">
          <BandHeading title={choices.title} lede={choices.lede} />
          <FactGrid columns={2} items={choices.items.map((i) => ({ ...i, icon: icons[i.icon] }))} className="w-full" />
        </section>

        <StepRow id="cra" title={cra.title} art={<ArtCard><FeatureArt kind="spaces" /></ArtCard>} flip>
          {cra.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <PillLinks links={cra.links} className="mt-[6px]" />
        </StepRow>

        <section id="questions" className="mx-auto flex w-full max-w-[760px] scroll-mt-[120px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading title={page.faqTitle} />
          <div className="border-t border-black/10">
            {page.faq.map((f) => (
              <MoreDetail key={f.q} summary={f.q}>
                <p>{f.a}</p>
              </MoreDetail>
            ))}
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-[760px]">
        <GuideCta heading={page.cta.heading} body={page.cta.body} link={page.cta.guideLink} />
        <p className="mt-[28px] text-center text-[13px] text-pretty text-black/40">{arc.disclaimer}</p>
      </div>
    </PageShell>
  );
}
