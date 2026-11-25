import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { AppIcon, LogoMark } from "@/components/site/logo";
import { brandColours, brandTile } from "@/components/site/brand-marks";
import { ArtCard, BandHeading, PillLinks, StepRow } from "@/components/site/visual-page";
import { GridCaption, Text } from "@/components/site/trust-kit";
import { SegmentSpotlight, Swatch, TypeSpecimen } from "@/components/site/design-kit";
import { InstallArt } from "@/components/mockups/install-art";
import { ArchiveReasonsArt, ArcNotesArt, SidebarLayersArt, SpaceThemesArt } from "@/components/mockups/design-notes-art";
import { palette, themes } from "@/components/mockups/primitives";

export const metadata = pageMetadata({
  title: "Design notes",
  description: "The ideas behind Cra: why a sidebar, how spaces and the archive work, what was learned from Arc, and the mark.",
  path: "/design-notes",
});

/** The four colours of the mark and the four kinds of thing in the sidebar they stand for. */
const segments = [
  { layer: "l1", name: "Blue", meaning: "Favorites" },
  { layer: "l3", name: "Coral", meaning: "Pinned" },
  { layer: "l2", name: "Green", meaning: "Today" },
  { layer: "l4", name: "Yellow", meaning: "The archive" },
] as const;

const siteColours = [
  { name: "The page", meaning: "A cool near-white", value: "#f6f7fb", colour: "#f6f7fb" },
  { name: "Text", meaning: "Black at 85 percent", value: "rgb(0 0 0 / 0.85)", colour: "rgb(0 0 0 / 0.85)", dark: true },
  { name: "Cobalt", meaning: "The one saturated colour: the hero and the closing arc", value: "#2f55f0", colour: "#2f55f0", dark: true },
];

/** Four space themes behind the mark, to show its white edge keeps it apart from any background. */
const backdrops = [themes.studio, themes.personal, themes.weekend, themes.reading].map((t) => palette(t).gradient);

const Notes = ({ items }: { items: readonly string[] }) =>
  items.map((p) => (
    <p key={p}>
      <Text text={p} />
    </p>
  ));

/** The design notes as a design page: the mark and its colours big, then each idea with its picture. */
export default function DesignNotesPage() {
  return (
    <PageShell
      width="wide"
      centered
      eyebrow="Design notes"
      title="The ideas behind Cra"
      lede="A browser is a place you spend the day. These notes explain the decisions that shape it."
    >
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Design notes", path: "/design-notes" }])} />

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <section id="mark" className="flex scroll-mt-[24px] flex-col gap-[14px]">
          <div className="grid gap-[14px] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <ArtCard className="flex min-h-[340px] flex-col items-center justify-center gap-[28px] px-[20px] py-[48px] md:min-h-[520px]">
              <AppIcon className="size-[200px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.18)] md:size-[280px]" />
              <p className="flex flex-wrap items-center justify-center gap-x-[12px] gap-y-[6px] text-center text-[14px] text-black/55">
                <span className="font-medium text-black/75">App icon</span>
                The mark on the sand tile
                <span className="flex items-center gap-[6px] font-mono text-[12.5px]">
                  <span className="size-[12px] rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]" style={{ background: brandTile.a }} />
                  {brandTile.a}
                  <span className="size-[12px] rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]" style={{ background: brandTile.b }} />
                  {brandTile.b}
                </span>
              </p>
            </ArtCard>
            <div className="grid gap-[14px] sm:grid-cols-2 md:grid-cols-1">
              <figure className="flex flex-col items-center justify-center gap-[20px] rounded-[20px] border-[0.5px] border-black/20 bg-white px-[20px] py-[36px]">
                <LogoMark className="size-[132px] md:size-[150px]" />
                <figcaption className="text-center text-[14px] text-black/55">
                  <span className="font-medium text-black/75">Colour</span>, with its white sticker edge
                </figcaption>
              </figure>
              <figure className="flex flex-col items-center justify-center gap-[20px] rounded-[20px] bg-[#0b0c10] px-[20px] py-[36px] text-white">
                <LogoMark tone="mono" className="size-[132px] md:size-[150px]" />
                <figcaption className="text-center text-[14px] text-white/55">
                  <span className="font-medium text-white/85">Single colour</span>, for favicons and the footer
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="colours" className="flex scroll-mt-[24px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading
            eyebrow="The mark"
            title="A heavy C cut into four segments"
            lede="Each a translucent ribbon in its own colour. The four colours are the four kinds of thing in the sidebar."
          />
          <ul className="grid grid-cols-2 gap-[10px] md:gap-[14px] lg:grid-cols-4">
            {segments.map((s) => (
              <Swatch key={s.layer} colour={brandColours[s.layer]} name={s.meaning} meaning={s.name} value={brandColours[s.layer]} dark={s.layer !== "l4"}>
                <span className="aspect-square h-[68%] rounded-full bg-white/90 p-[7%] shadow-[0_8px_24px_rgb(0_0_0/0.12)]">
                  <SegmentSpotlight layer={s.layer} />
                </span>
              </Swatch>
            ))}
          </ul>
        </section>

        <StepRow
          id="sticker"
          eyebrow="Up close"
          title="One shape from across the room"
          art={
            <div className="relative grid aspect-[335/300] w-full grid-cols-2 grid-rows-2 overflow-hidden rounded-[20px]">
              {backdrops.map((g) => (
                <span key={g} style={{ backgroundImage: g }} />
              ))}
              <span className="absolute inset-0 flex items-center justify-center">
                <LogoMark className="size-[78%]" />
              </span>
            </div>
          }
        >
          <Notes
            items={[
              "Where two segments overlap, the colours multiply into a darker join, so the letter reads as one shape from across the room and as a stack of colours up close.",
              "A white sticker edge separates it from any background. Assets live in `brand/` in the repository.",
            ]}
          />
          <PillLinks links={[{ label: "Brand assets", href: "/brand" }]} className="mt-[6px]" />
        </StepRow>

        <StepRow id="sidebar" eyebrow="Note 1" title="A sidebar, not a strip" art={<ArtCard><SidebarLayersArt /></ArtCard>} flip>
          <Notes
            items={[
              "A horizontal tab strip treats every page the same and runs out of room by lunch. A sidebar has height, so tabs can have titles you can read, structure you can see, and a place to rest.",
              "Cra’s sidebar has three layers: favorites at the top, shared by every space; pinned tabs, which belong to a space and keep a home URL; and Today, where everything else lands and from which everything else eventually leaves.",
            ]}
          />
        </StepRow>

        <StepRow id="spaces" eyebrow="Note 2" title="Spaces are contexts, not folders" art={<ArtCard><SpaceThemesArt /></ArtCard>}>
          <Notes
            items={[
              "A space is a complete sidebar for one part of your life, with its own colour so you know where you are before you read anything. Switching is a keystroke.",
              "The colour is a gradient of one or two colours pulled toward white or black depending on the space’s appearance, with a little grain, so it feels like paper rather than a flat fill. The site’s hero and feature pictures use the same themes.",
            ]}
          />
        </StepRow>

        <StepRow id="archive" eyebrow="Note 3" title="Tabs should expire" art={<ArtCard><ArchiveReasonsArt /></ArtCard>} flip>
          <Notes
            items={[
              "Most tabs are opened to answer a question and never closed. Cra closes them for you after a window you choose and keeps them in an archive with the reason they left: closed by hand, cleared from Today, expired, or removed with a space.",
              "Nothing is lost and nothing piles up. Pinned tabs never expire, which is what pinning means.",
            ]}
          />
        </StepRow>

        <StepRow id="command-bar" eyebrow="Note 4" title="One box for everything" art={<ArtCard><InstallArt art="commandBar" /></ArtCard>}>
          <Notes
            items={[
              "The command bar searches open tabs, the archive, history, a bundled list of popular domains and the app’s own actions.",
              "Its ranking blends recency, how often you switch to a tab, and what you picked the last time you typed the same prefix. All of that is computed locally; there is no suggestion service to send keystrokes to.",
            ]}
          />
        </StepRow>

        <StepRow id="arc" eyebrow="Note 5" title="What was learned from Arc" art={<ArtCard><ArcNotesArt /></ArtCard>} flip>
          <Notes
            items={[
              "Cra started by reading what Arc writes to disk: the shape of its sidebar store, the archive, the command bar’s ranking signals and its key bindings. The data model follows that shape where it was good, which also makes importing from Arc exact.",
              "The notes are in `docs/arc-reverse-engineering.md` in the repository. The engine is a deliberate difference: Chrome’s own, so sites behave as they do in Chrome and the DevTools are Chrome’s.",
            ]}
          />
        </StepRow>

        <section id="type" className="flex scroll-mt-[24px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading eyebrow="This site" title="Type and colour on this site" />
          <div className="grid gap-[14px] md:grid-cols-2">
            <TypeSpecimen family="font-serif" name="Instrument Serif" use="Headings, a free face" sample="A browser is a place you spend the day." />
            <TypeSpecimen family="font-sans" name="Geist" use="Text" sample="A browser is a place you spend the day." />
          </div>
          <div className="flex flex-col gap-[16px]">
            <GridCaption>Colour</GridCaption>
            <ul className="grid gap-[10px] sm:grid-cols-3 md:gap-[14px]">
              {siteColours.map((c) => (
                <Swatch key={c.name} colour={c.colour} name={c.name} meaning={c.meaning} value={c.value} dark={c.dark} short />
              ))}
            </ul>
          </div>
          <p className="mx-auto max-w-[60ch] text-center text-[17px] leading-[1.55] text-pretty text-black/60">
            Product pictures are drawn in CSS from the same primitives as the real sidebar, so they stay sharp at any size and recolour with the themes.
          </p>
        </section>

        <section className="flex flex-col items-center gap-[24px]">
          <BandHeading title="Questions or ideas?" lede="The roadmap says what is next." />
          <PillLinks className="justify-center" links={[{ label: "Roadmap", href: "/roadmap" }, { label: "Brand assets", href: "/brand" }]} />
        </section>
      </div>
    </PageShell>
  );
}
