import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { AppIcon, LogoMark } from "@/components/site/logo";
import { brandColours } from "@/components/site/brand-marks";

export const metadata = pageMetadata({
  title: "Design notes",
  description: "The ideas behind Cra: why a sidebar, how spaces and the archive work, what was learned from Arc, and the mark.",
  path: "/design-notes",
});

export default function DesignNotesPage() {
  return (
    <PageShell eyebrow="Design notes" title="The ideas behind Cra" lede="A browser is a place you spend the day. These notes explain the decisions that shape it.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Design notes", path: "/design-notes" }])} />
      <div className="article">
        <h2 className="!mt-0">A sidebar, not a strip</h2>
        <p>
          A horizontal tab strip treats every page the same and runs out of room by lunch. A sidebar has height, so tabs can have titles you can read, structure you can see, and a place to rest. Cra’s sidebar has three layers: favorites at the top, shared by every space; pinned tabs, which belong to a space and keep a home URL; and Today, where everything else lands and from which everything else eventually leaves.
        </p>

        <h2>Spaces are contexts, not folders</h2>
        <p>
          A space is a complete sidebar for one part of your life, with its own colour so you know where you are before you read anything. Switching is a keystroke. The colour is a gradient of one or two colours pulled toward white or black depending on the space’s appearance, with a little grain, so it feels like paper rather than a flat fill. The site’s hero and feature pictures use the same themes.
        </p>

        <h2>Tabs should expire</h2>
        <p>
          Most tabs are opened to answer a question and never closed. Cra closes them for you after a window you choose and keeps them in an archive with the reason they left: closed by hand, cleared from Today, expired, or removed with a space. Nothing is lost and nothing piles up. Pinned tabs never expire, which is what pinning means.
        </p>

        <h2>One box for everything</h2>
        <p>
          The command bar searches open tabs, the archive, history, a bundled list of popular domains and the app’s own actions. Its ranking blends recency, how often you switch to a tab, and what you picked the last time you typed the same prefix. All of that is computed locally; there is no suggestion service to send keystrokes to.
        </p>

        <h2>What was learned from Arc</h2>
        <p>
          Cra started by reading what Arc writes to disk: the shape of its sidebar store, the archive, the command bar’s ranking signals and its key bindings. The data model follows that shape where it was good, which also makes importing from Arc exact. The notes are in <code>docs/arc-reverse-engineering.md</code> in the repository. The engine is a deliberate difference: Chromium Embedded Framework, so sites behave as they do in Chrome and the DevTools are Chrome’s.
        </p>

        <h2>The mark</h2>
        <div className="not-prose my-[20px] flex flex-wrap items-center gap-[24px]">
          <AppIcon className="size-[96px] drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]" />
          <LogoMark className="size-[72px]" />
          <LogoMark tone="mono" className="size-[72px]" />
        </div>
        <p>
          A heavy C cut into four segments, each a translucent ribbon in its own colour. Where two segments overlap, the colours multiply into a darker join, so the letter reads as one shape from across the room and as a stack of colours up close. A white sticker edge separates it from any background. The four colours are the four kinds of thing in the sidebar: {" "}
          <span style={{ color: brandColours.l1 }}>■</span> favorites, <span style={{ color: brandColours.l3 }}>■</span> pinned, <span style={{ color: brandColours.l2 }}>■</span> Today and <span style={{ color: brandColours.l4 }}>■</span> the archive. The single-colour version is for favicons and the footer. Assets live in <code>brand/</code> in the repository.
        </p>

        <h2>Type and colour on this site</h2>
        <p>
          Headings are set in Instrument Serif and the hero wordmark in Italiana, both free faces. Text is Geist. The page is a cool near-white, text is black at 85 percent, and one saturated cobalt carries the hero and the closing arc. Product pictures are drawn in CSS from the same primitives as the real sidebar, so they stay sharp at any size and recolour with the themes.
        </p>

        <p>
          Questions or ideas? The <Link href="/roadmap">roadmap</Link> says what is next.
        </p>
      </div>
    </PageShell>
  );
}
