import { Check, CircleArrowDown, Code, Cpu, Eye, HandHeart, Minus, Puzzle, RefreshCw, ScrollText, ShieldCheck, Smartphone, Sparkles, Tv, Users } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "cn";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta } from "@/components/site/guide";
import { ArtCard, BandHeading, FactGrid, MoreDetail, PillLinks, Rich, StatRow, StepRow, type Icon } from "@/components/site/visual-page";
import { FeatureArt } from "@/components/mockups/feature-art";
import { DataFolderArt, LiveFolderArt, ShortcutsArt } from "@/components/mockups/alternative-art";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { arcAlternative as page } from "@/content/arc-guides";
import { arc } from "@/content/site";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/arc-alternative" });

const icons: Record<string, Icon> = {
  profiles: Users,
  max: Sparkles,
  script: ScrollText,
  iphone: Smartphone,
  engine: Cpu,
  shield: ShieldCheck,
  extensions: Puzzle,
  sync: RefreshCw,
  updates: CircleArrowDown,
  streaming: Tv,
  code: Code,
  eye: Eye,
  independent: HandHeart,
};

const arts: Record<(typeof page.carries.cards)[number]["art"], ReactNode> = {
  spaces: <FeatureArt kind="spaces" />,
  commandBar: <ShortcutsArt />,
  little: <FeatureArt kind="little" />,
  liveFolder: <LiveFolderArt />,
};

const withIcons = (items: readonly { icon: string; title: string; body: string }[]) => items.map((i) => ({ ...i, icon: icons[i.icon] }));

/** A card like the home page's features: a tag, a line, and a picture fading out at the bottom. */
function ArtTile({ tag, body, art, span }: { tag: string; body: string; art: ReactNode; span: number }) {
  return (
    <article
      className={cn(
        "col-span-12 flex flex-col overflow-hidden rounded-[12px] border-[0.5px] border-black/30 [transform:translateZ(0)] md:min-h-[420px]",
        span === 6 ? "md:col-span-6" : "md:col-span-4",
      )}
    >
      <div className="flex shrink-0 flex-col gap-[14px] p-[22px] pb-[26px] lg:gap-[18px] lg:p-[30px]">
        <div className="-ml-1 h-[30px] w-fit rounded-[20px] bg-white px-[12px] text-[12px] leading-[30px] tracking-[0.06em] text-black/55 uppercase">{tag}</div>
        <p className="p2-body font-light text-pretty text-black/70 lg:text-[19px] lg:leading-[1.5]">
          <Rich text={body} />
        </p>
      </div>
      <div className="drop-shadow-art flex min-h-0 flex-1 items-end px-[22px] md:px-[30px] lg:px-[48px]">
        <div className="mask-fade-bottom w-full overflow-hidden rounded-t-[12px]">{art}</div>
      </div>
    </article>
  );
}

/** One cell of the Arc and Cra table: a tick, a dash, or a short word. */
function Mark({ value, cra }: { value: boolean | string; cra?: boolean }) {
  if (typeof value === "string") return <span className="text-[13px] leading-[1.3] text-black/55 md:text-[14px]">{value}</span>;
  if (!value) return <Minus aria-label="No" className="size-[16px] text-black/30" strokeWidth={2} />;
  return (
    <span
      aria-label="Yes"
      className={cn("flex size-[24px] items-center justify-center rounded-full", cra ? "bg-black text-white" : "bg-black/[0.07] text-black/70")}
    >
      <Check className="size-[14px]" strokeWidth={2.5} />
    </span>
  );
}

const tableCols = "grid grid-cols-[minmax(0,1fr)_56px_60px] items-center gap-x-[8px] md:grid-cols-[minmax(0,1fr)_120px_120px] md:gap-x-[16px]";

/** What's in Arc and not in Cra, and the other way round, as one hairline table. */
function CompareTable() {
  return (
    <div className="overflow-hidden rounded-[14px] border-[0.5px] border-black/20 bg-white/70">
      <div className={cn(tableCols, "caption border-b-[0.5px] border-black/15 px-[16px] py-[14px] text-black/45 md:px-[28px]")}>
        <span />
        <span className="text-center">Arc</span>
        <span className="text-center">Cra</span>
      </div>
      {page.missing.groups.map((group) => (
        <div key={group.title}>
          <p className="caption border-b-[0.5px] border-black/10 bg-black/[0.025] px-[16px] py-[10px] text-black/45 md:px-[28px]">{group.title}</p>
          <ul className="divide-y-[0.5px] divide-black/10">
            {group.rows.map((row) => (
              <li key={row.feature} className={cn(tableCols, "px-[16px] py-[16px] md:px-[28px] md:py-[18px]")}>
                <span className="flex min-w-0 flex-col gap-[3px]">
                  <span className="text-[16px] leading-[1.35] font-medium text-black/85 md:text-[17px]">{row.feature}</span>
                  {"note" in row ? <span className="text-[14px] leading-[1.45] text-pretty text-black/55 md:text-[15px]">{row.note}</span> : null}
                </span>
                <span className="flex justify-center text-center">
                  <Mark value={row.arc} />
                </span>
                <span className="flex justify-center text-center">
                  <Mark value={row.cra} cra />
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** For people searching for what to use after Arc: what carries over, what's different, what's missing. */
export default function ArcAlternativePage() {
  const { carries, different, missing, openSource } = page;
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/arc-alternative" }]), faqLd(page.faq)]} />

      <div className="flex flex-col gap-[88px] md:gap-[140px]">
        <StatRow items={page.stats} className="mx-auto w-full max-w-[960px]" />

        <section id="carries-over" className="flex scroll-mt-[120px] flex-col gap-[36px] md:gap-[64px]">
          <BandHeading title={carries.title} lede={carries.lede} />
          <div className="grid grid-cols-12 gap-[10px] md:grid-cols-10 md:gap-[20px]">
            {carries.cards.map((c) => (
              <ArtTile key={c.tag} tag={c.tag} body={c.body} span={c.span} art={arts[c.art]} />
            ))}
          </div>
          <div className="flex flex-col items-center gap-[28px]">
            <FactGrid columns={2} items={withIcons(carries.more)} className="w-full" />
            <PillLinks links={carries.links} className="justify-center" />
          </div>
        </section>

        <section id="different" className="flex scroll-mt-[120px] flex-col items-center gap-[36px] md:gap-[56px]">
          <BandHeading title={different.title} lede={different.lede} />
          <FactGrid columns={3} items={withIcons(different.items)} className="w-full" />
          <PillLinks links={different.links} className="justify-center" />
        </section>

        <section id="missing" className="mx-auto flex w-full max-w-[960px] scroll-mt-[120px] flex-col items-center gap-[36px] md:gap-[56px]">
          <BandHeading title={missing.title} lede={missing.lede} />
          <div className="w-full">
            <CompareTable />
          </div>
          <PillLinks links={missing.links} className="justify-center" />
        </section>

        <div className="flex flex-col gap-[40px] md:gap-[56px]">
          <StepRow id="open-source" title={openSource.title} art={<ArtCard><DataFolderArt /></ArtCard>}>
            {openSource.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <PillLinks links={openSource.links} className="mt-[6px]" />
          </StepRow>
          <FactGrid columns={3} items={withIcons(openSource.items)} />
        </div>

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
