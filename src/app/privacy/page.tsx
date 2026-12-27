import Image from "next/image";
import {
  BarChart3,
  BellOff,
  CheckCheck,
  Cloud,
  Code2,
  Cpu,
  EyeOff,
  Globe,
  HardDrive,
  Mic,
  Puzzle,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SplitSquareHorizontal,
  Tag,
  Keyboard,
  TriangleAlert,
  Users,
  WifiOff,
} from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { ArtCard, BandHeading, PillLinks, StepRow, type Icon } from "@/components/site/visual-page";
import { CardGrid, GridCaption, InfoTable, Text } from "@/components/site/trust-kit";
import {
  BlockerArt,
  DailyCountArt,
  DataFolderArt,
  KeychainPromptArt,
  SharingSettingsArt,
  StaysLeavesArt,
} from "@/components/mockups/trust-art";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { privacyPage as page } from "@/content/privacy";

export const metadata = pageMetadata({ title: "Privacy", description: page.description, path: "/privacy" });

const icons: Record<string, Icon> = {
  pages: Globe,
  search: Search,
  suggestions: Keyboard,
  extensions: Puzzle,
  updates: RefreshCw,
  count: Users,
  safe: ShieldAlert,
  components: Cpu,
  checked: CheckCheck,
  stored: HardDrive,
  noip: EyeOff,
  source: Code2,
  phone: Smartphone,
  sparkles: Sparkles,
  voice: Mic,
  cloud: Cloud,
  shield: ShieldCheck,
  crash: TriangleAlert,
  chart: BarChart3,
  split: SplitSquareHorizontal,
  tag: Tag,
  off: BellOff,
};

const withIcons = <T extends { icon: string }>(items: readonly T[]) => items.map((i) => ({ ...i, icon: icons[i.icon] ?? WifiOff }));

/** A short list with dots, whose lines can hold links. */
function DotList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={className ?? "flex flex-col gap-[8px]"}>
      {items.map((item) => (
        <li key={item} className="relative pl-[18px] before:absolute before:top-[0.7em] before:left-[2px] before:size-[5px] before:rounded-full before:bg-black/25">
          <Text text={item} />
        </li>
      ))}
    </ul>
  );
}

/** What Cra keeps, what leaves the Mac and what you can share, as pictures and cards instead of a wall of text. */
export default function PrivacyPage() {
  const { short, stays, leaves, userCount, sharing, blocking, imports, iphone, website } = page;
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <p className="caption -mt-[24px] mb-[48px] text-center text-black/45 md:-mt-[32px] md:mb-[64px]">Last updated {page.updated}</p>

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <StepRow id="short-version" title={short.title} art={<ArtCard><StaysLeavesArt /></ArtCard>}>
          <DotList items={short.items} />
        </StepRow>

        <StepRow id="stays" title={stays.title} art={<ArtCard><DataFolderArt /></ArtCard>} flip>
          <p><Text text={stays.intro} /></p>
          <InfoTable rows={stays.files} />
          <p>{stays.after}</p>
        </StepRow>

        <section id="leaves" className="flex scroll-mt-[120px] flex-col gap-[32px] md:gap-[44px]">
          <BandHeading title={leaves.title} lede={leaves.lede} />
          <CardGrid columns={2} items={withIcons(leaves.items)} />
        </section>

        <StepRow id="user-count" eyebrow={userCount.eyebrow} title={userCount.title} art={<ArtCard><DailyCountArt /></ArtCard>}>
          {userCount.paragraphs.map((p) => (
            <p key={p}><Text text={p} /></p>
          ))}
        </StepRow>

        <section id="sharing" className="flex scroll-mt-[120px] flex-col gap-[40px] md:gap-[56px]">
          <StepRow eyebrow={sharing.eyebrow} title={sharing.title} art={<ArtCard><SharingSettingsArt /></ArtCard>} flip>
            {sharing.paragraphs.map((p) => (
              <p key={p}><Text text={p} /></p>
            ))}
          </StepRow>

          <div className="grid gap-[14px] md:grid-cols-2">
            <div className="flex flex-col gap-[14px]">
              <GridCaption>{sharing.stats.title}</GridCaption>
              <p className="text-[15px] leading-[1.55] text-pretty text-black/60">{sharing.stats.intro}</p>
              <InfoTable rows={sharing.stats.rows} />
            </div>
            <div className="flex flex-col gap-[14px]">
              <GridCaption>{sharing.crashes.title}</GridCaption>
              <p className="text-[15px] leading-[1.55] text-pretty text-black/60">{sharing.crashes.intro}</p>
              <div className="grid gap-[10px] sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <div className="rounded-[14px] border-[0.5px] border-dashed border-black/20 p-[18px]">
                  <p className="text-[15px] font-medium text-black/70">{sharing.crashes.removedTitle}</p>
                  <DotList items={sharing.crashes.removed} className="mt-[10px] flex flex-col gap-[6px] text-[15px] leading-[1.45] text-black/50" />
                </div>
                <div className="rounded-[14px] border-[0.5px] border-black/20 bg-white/70 p-[18px]">
                  <p className="text-[15px] font-medium text-black/80">{sharing.crashes.keptTitle}</p>
                  <DotList items={sharing.crashes.kept} className="mt-[10px] flex flex-col gap-[6px] text-[15px] leading-[1.45] text-black/60" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[16px]">
            <GridCaption>{sharing.where.title}</GridCaption>
            <CardGrid columns={2} items={withIcons(sharing.where.items)} />
          </div>
        </section>

        <StepRow id="blocking" eyebrow={blocking.eyebrow} title={blocking.title} art={<ArtCard><BlockerArt /></ArtCard>}>
          {blocking.paragraphs.map((p) => (
            <p key={p}><Text text={p} /></p>
          ))}
          <p className="text-[14px] leading-[1.55] text-black/45"><Text text={blocking.credit} /></p>
        </StepRow>

        <StepRow id="imports" eyebrow={imports.eyebrow} title={imports.title} art={<ArtCard><KeychainPromptArt /></ArtCard>} flip>
          {imports.paragraphs.map((p) => (
            <p key={p}><Text text={p} /></p>
          ))}
        </StepRow>

        <section id="iphone" className="flex scroll-mt-[120px] flex-col gap-[40px] md:gap-[56px]">
          <StepRow
            eyebrow={iphone.eyebrow}
            title={iphone.title}
            art={
              <ArtCard className="flex aspect-[335/300] items-end justify-center">
                <div className="w-[44%] translate-y-[14%] overflow-hidden rounded-[30px] border-[6px] border-black/85 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                  <Image src="/iphone/search.webp" alt="Cra on iPhone: the search sheet" width={402} height={874} className="block h-auto w-full rounded-[24px]" />
                </div>
              </ArtCard>
            }
          >
            {iphone.paragraphs.map((p) => (
              <p key={p}><Text text={p} /></p>
            ))}
          </StepRow>
          <div className="flex flex-col gap-[10px] md:gap-[14px]">
            <CardGrid columns={3} items={withIcons(iphone.items).slice(0, 6)} />
            <CardGrid columns={2} items={withIcons(iphone.items).slice(6)} className="md:grid-cols-1" />
          </div>
        </section>

        <section id="website" className="flex scroll-mt-[120px] flex-col gap-[32px] md:gap-[44px]">
          <BandHeading eyebrow={website.eyebrow} title={website.title} lede={website.lede} />
          <CardGrid columns={2} items={withIcons(website.items)} />
        </section>
      </div>

      <div className="mt-[72px] flex flex-col items-center gap-[20px] md:mt-[100px]">
        <PillLinks links={page.next} className="justify-center" />
        <p className="max-w-[60ch] text-center text-[15px] text-pretty text-black/50">
          <Text text={page.changes} />
        </p>
      </div>
    </PageShell>
  );
}
