import { FileJson, Globe, Settings2, SquareTerminal } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { KeyCombo } from "@/components/site/kbd";
import { ShortcutBoard } from "@/components/site/shortcut-board";
import { ArtCard, BandHeading, FactGrid, PillLinks, StepRow } from "@/components/site/visual-page";
import { InstallArt } from "@/components/mockups/install-art";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Keyboard shortcuts",
  description: "Every default shortcut in Cra, and the words that run each action from the command bar.",
  path: "/shortcuts",
});

const changing = [
  { icon: Settings2, title: "Rebind in Settings", body: "Open Settings → Shortcuts, click a shortcut and press the new keys. Conflicts are flagged." },
  {
    icon: FileJson,
    title: "Saved in one file",
    body: "Overrides are saved in `~/Library/Application Support/Cra/keybindings.json`, as a map from an action id to its shortcuts.",
  },
  {
    icon: Globe,
    title: "Pages go first",
    body: "Like Chrome, pages get the first chance at shortcuts that are not reserved, so ⌘F inside Google Docs still finds in the document.",
  },
  { icon: SquareTerminal, title: "The same action ids", body: "The action ids are the same ones the `cra://` scheme accepts." },
];

/** Arc's shortcuts as Cra does them: a searchable keycap board, the command bar's words, and how to change them. */
export default function ShortcutsPage() {
  return (
    <PageShell
      width="wide"
      centered
      eyebrow="Reference"
      title="Keyboard shortcuts"
      lede="Arc’s defaults, out of the box. Each action also has words you can type into the command bar. Rebind anything in Settings → Shortcuts."
    >
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Keyboard shortcuts", path: "/shortcuts" }])} />

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <ShortcutBoard />

        <StepRow
          id="command-bar"
          eyebrow="No shortcut needed"
          title="Or type what you want"
          art={
            <div aria-hidden>
              <ArtCard>
                <InstallArt art="commandBar" />
              </ArtCard>
            </div>
          }
        >
          <p className="flex flex-wrap items-center gap-x-[8px] gap-y-[6px]">
            Press <KeyCombo keys={["⌘", "T"]} /> or <KeyCombo keys={["⌘", "L"]} /> for the command bar.
          </p>
          <p>Each action has words you can type there to run it, shown in grey under the action above. Actions without a shortcut of their own are run this way.</p>
        </StepRow>

        <section id="changing-shortcuts" className="scroll-mt-[120px]">
          <BandHeading eyebrow="Make them yours" title="Changing shortcuts" />
          <FactGrid columns={2} className="mx-auto mt-[32px] max-w-[900px] md:mt-[40px]" items={changing} />
          <PillLinks className="mt-[24px] justify-center" links={[{ label: "Scripting Cra with cra://", href: "/help#scripting" }]} />
        </section>
      </div>
    </PageShell>
  );
}
