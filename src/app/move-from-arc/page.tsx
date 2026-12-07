import { Archive, Brush, Columns2, History, KeyRound, Layers, Pin, Puzzle, Settings2, Star, Users, Zap } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta } from "@/components/site/guide";
import { KeyCombo } from "@/components/site/kbd";
import { ArtCard, BandHeading, Bullets, FactGrid, MoreDetail, PillLinks, Rich, StepRow, type Icon } from "@/components/site/visual-page";
import { InstallArt } from "@/components/mockups/install-art";
import { DefaultBrowserArt, ImportedArt, UpdateChannelArt } from "@/components/mockups/guide-art";
import { breadcrumbLd, faqLd, howToLd, pageMetadata } from "@/lib/seo";
import { moveFromArc as page } from "@/content/arc-guides";
import { arc } from "@/content/site";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/move-from-arc" });

const icons: Record<string, Icon> = {
  spaces: Layers,
  pinned: Pin,
  favorites: Star,
  archive: Archive,
  settings: Settings2,
  profiles: Users,
  passwords: KeyRound,
  extensions: Puzzle,
  history: History,
  boosts: Zap,
  easels: Brush,
  split: Columns2,
};

const step = Object.fromEntries(page.steps.map((s) => [s.id, s])) as Record<(typeof page.steps)[number]["id"], (typeof page.steps)[number]>;

/** The switch from Arc in five pictured steps: download, import, default browser, update channel, help. */
export default function MoveFromArcPage() {
  const { download, import: imp, "default-browser": def, "update-channel": channel, help } = step;
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/move-from-arc" }]),
          howToLd(
            page.metaTitle,
            page.description,
            page.steps.map((s) => `${s.title}. ${s.paragraphs[0].replaceAll("`", "")}`),
          ),
          faqLd(page.faq),
        ]}
      />

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <StepRow id={download.id} number={1} title={download.title} art={<ArtCard><InstallArt art="dmg" /></ArtCard>}>
          <p><Rich text={download.paragraphs[0]} /></p>
          <p className="text-[15px] text-black/50"><Rich text={download.paragraphs[1]} /></p>
          <PillLinks links={download.links} className="mt-[6px]" />
        </StepRow>

        <div className="flex flex-col gap-[40px] md:gap-[56px]">
          <StepRow id={imp.id} number={2} title={imp.title} art={<ArtCard><ImportedArt /></ArtCard>} flip>
            <p><Rich text={imp.paragraphs[0]} /></p>
            <PillLinks links={imp.links} className="mt-[6px]" />
          </StepRow>
          <div className="flex flex-col gap-[16px]">
            <h3 className="caption text-black/45">{page.brings.title}</h3>
            <FactGrid columns={4} items={page.brings.items.map((i) => ({ ...i, icon: icons[i.icon] }))} />
            <h3 className="caption mt-[20px] text-black/45">{page.brings.staysTitle}</h3>
            <FactGrid columns={4} items={page.brings.stays.map((i) => ({ ...i, icon: icons[i.icon], muted: true }))} />
            <MoreDetail summary="Importing again, and Full Disk Access" className="mt-[8px]">
              <p><Rich text={imp.after?.[0] ?? ""} /></p>
            </MoreDetail>
          </div>
        </div>

        <StepRow id={def.id} number={3} title={def.title} art={<ArtCard><DefaultBrowserArt /></ArtCard>}>
          <p><Rich text={def.paragraphs[0]} /></p>
          <PillLinks links={def.links} className="mt-[6px]" />
        </StepRow>

        <StepRow id={channel.id} number={4} title={channel.title} art={<ArtCard><UpdateChannelArt /></ArtCard>} flip>
          <p><Rich text={channel.paragraphs[0]} /></p>
          <Bullets items={channel.items ?? []} />
          <PillLinks links={channel.links} className="mt-[6px]" />
        </StepRow>

        <StepRow id={help.id} number={5} title={help.title} art={<ArtCard><InstallArt art="commandBar" /></ArtCard>}>
          <ul className="flex flex-wrap gap-x-[22px] gap-y-[10px]">
            {page.keys.map((k) => (
              <li key={k.label} className="flex items-center gap-[8px] text-[15px] text-black/60">
                <KeyCombo keys={k.keys} />
                {k.label}
              </li>
            ))}
          </ul>
          <p><Rich text={help.paragraphs[0].replace(/^The shortcuts are Arc’s: [^.]+\. /, "The shortcuts are Arc’s. ")} /></p>
          <p><Rich text={help.paragraphs[1]} /></p>
          <PillLinks links={help.links} className="mt-[6px]" />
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
        <GuideCta heading={page.cta.heading} body={page.cta.body} link={page.cta.otherLink} />
        <p className="mt-[28px] text-center text-[13px] text-pretty text-black/40">{arc.disclaimer}</p>
      </div>
    </PageShell>
  );
}
