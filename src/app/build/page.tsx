import { BadgeCheck, Download, HardDrive, Hammer, Laptop, Package } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { ArtCard, BandHeading, FactGrid, PillLinks, StepRow } from "@/components/site/visual-page";
import { CardGrid, GridCaption, Text } from "@/components/site/trust-kit";
import { EnvGrid, RepoList, TerminalCard, type TerminalLine } from "@/components/site/build-kit";
import { DataFolderArt } from "@/components/mockups/trust-art";
import { breadcrumbLd, howToLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

const description = "Build Cra on your own Mac: one script fetches Cra’s engine, Chrome’s own framework, compiles the Swift app and assembles the bundle.";

export const metadata = pageMetadata({
  title: "Build from source",
  description,
  path: "/build",
});

const requirements = [
  { icon: Laptop, title: "macOS 14 or later", body: "On Apple silicon or Intel. The fetch script pins Cra’s engine build for your Mac’s CPU." },
  { icon: Hammer, title: "Xcode 16 or later", body: "For the Swift 5.10 toolchain and the macOS 14 SDK." },
  { icon: HardDrive, title: "About 1 GB of disk", body: "For the engine and build products." },
];

/** Build and run, one command per step, each with its picture. */
const steps: readonly { id: string; title: string; body: readonly string[]; lines: readonly TerminalLine[] }[] = [
  {
    id: "clone",
    title: "Get the source",
    body: ["Clone the repository and go into it."],
    lines: [{ command: `git clone ${site.githubUrl}.git` }, { command: "cd cra" }],
  },
  {
    id: "build",
    title: "Build",
    body: ["`scripts/build.sh` builds Cra. Its first run fetches the engine, about 110 MB.", "`scripts/build.sh debug` makes a debug build."],
    lines: [
      { comment: "first run fetches the engine (about 110 MB)" },
      { command: "scripts/build.sh" },
      { comment: "a debug build" },
      { command: "scripts/build.sh debug" },
    ],
  },
  {
    id: "run",
    title: "Run",
    body: ["`scripts/run.sh` builds if needed, then opens `build/Cra.app`.", "`scripts/run.sh --rebuild` forces a rebuild before launching."],
    lines: [
      { comment: "builds if needed, then opens build/Cra.app" },
      { command: "scripts/run.sh" },
      { comment: "forces a rebuild before launching" },
      { command: "scripts/run.sh --rebuild" },
    ],
  },
  {
    id: "dev",
    title: "Keep it rebuilding",
    body: ["`scripts/dev.sh` is the dev loop. It keeps a debug `CraDev.app` running and rebuilds it in a few seconds whenever a source file changes."],
    lines: [{ comment: "dev loop: rebuilds and relaunches on save" }, { command: "scripts/dev.sh" }],
  },
];

const buildSteps = [
  {
    icon: Download,
    tag: "Step 1",
    title: "Fetch the engine",
    body: "Runs `scripts/fetch-engine.sh`, which downloads the pinned engine into `vendor/engine`: Chrome’s own framework, built from a Chrome stable release with Cra’s layer and patches, its helper apps inside. Skipped when already done.",
  },
  {
    icon: Hammer,
    tag: "Step 2",
    title: "Compile the app",
    body: "Runs `swift build` for the app, which reaches the engine through the bridge header in `Sources/CraCEF/include`.",
  },
  { icon: Package, tag: "Step 3", title: "Stage the bundle", body: "Stages `Cra.app` with the engine’s framework and Sparkle for updates." },
  {
    icon: BadgeCheck,
    tag: "Step 4",
    title: "Sign and sync",
    body: "Ad-hoc signs everything, innermost first, then syncs the bundle into `build/Cra.app` so LaunchServices keeps treating it as the same app.",
  },
];

const env = [
  { name: "CRA_VERSION", fallback: "`0.1.0`", purpose: "Marketing version written into Info.plist" },
  { name: "CRA_BUILD", fallback: "timestamp", purpose: "Build number written into Info.plist" },
  { name: "CRA_ARCH", fallback: "this Mac’s CPU", purpose: "`x86_64` or `arm64`: build for the other CPU, into `build/<arch>/Cra.app`" },
  { name: "CRA_ENGINE_OUT", fallback: "unset", purpose: "Use an engine you built yourself with `scripts/build-chromium.sh`" },
];

const layout = [
  { path: "Sources/Cra", body: "The app: model, store, sidebar, command bar, windows, split view, import, settings" },
  { path: "Sources/CraCEF/include", body: "The bridge’s header, the engine API the Swift app sees" },
  { path: "engine/chromium", body: "The engine: Cra’s layer inside Chrome, its patches and branding" },
  { path: "docs/arc-reverse-engineering.md", body: "What was learned from Arc’s data files and how" },
  { path: "brand/", body: "Logo assets" },
  { path: "resources/blocklist", body: "The ad and tracker domain list, with its licence notices" },
  { path: "vendor/engine", body: "The engine, fetched, not committed" },
];

const scripting: readonly TerminalLine[] = [
  { comment: "any action id from the shortcuts page" },
  { command: `open "cra://action/newTab"` },
  { comment: "open the command bar with text" },
  { command: `open "cra://commandbar?query=github"` },
  { command: `open "cra://open?url=https://example.com&background=1"` },
  { comment: "in a Little Window" },
  { command: `open "cra://open?url=https://example.com&little=1"` },
  { command: `open "cra://import?source=arc&archive=1&settings=1"` },
  { comment: "close sheets, command bar, find bar" },
  { command: `open "cra://dismiss"` },
];

const plain = (s: string) => s.replaceAll("`", "");

/** Building Cra from source as pictured steps: what you need, four commands, what the script does, then the reference. */
export default function BuildPage() {
  return (
    <PageShell
      width="wide"
      centered
      eyebrow="For developers"
      title="Build from source"
      lede="Cra is a Swift app around Chrome’s own framework. One script does the whole build."
    >
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Build from source", path: "/build" }]),
          howToLd(
            "Build Cra from source",
            description,
            steps.map((s) => `${s.title}: ${s.lines.flatMap((l) => ("command" in l ? [l.command] : [])).join("; ")}. ${plain(s.body.join(" "))}`),
          ),
        ]}
      />

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <section id="requirements" className="flex scroll-mt-[24px] flex-col gap-[16px]">
          <GridCaption>Requirements</GridCaption>
          <FactGrid columns={3} items={requirements} />
        </section>

        <section id="build-and-run" className="flex scroll-mt-[24px] flex-col gap-[56px] md:gap-[96px]">
          <BandHeading title="Build and run" />
          {steps.map((s, i) => (
            <StepRow key={s.id} id={s.id} number={i + 1} title={s.title} flip={i % 2 === 1} art={<TerminalCard lines={s.lines} />}>
              {s.body.map((p) => (
                <p key={p}>
                  <Text text={p} />
                </p>
              ))}
              {i === 0 ? <PillLinks links={[{ label: "Cra on GitHub", href: site.githubUrl }]} className="mt-[6px]" /> : null}
            </StepRow>
          ))}
        </section>

        <section id="build-script" className="flex scroll-mt-[24px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading eyebrow="scripts/build.sh" title="What the build script does" />
          <CardGrid columns={2} items={buildSteps} />
        </section>

        <section id="environment" className="flex scroll-mt-[24px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading title="Environment variables" />
          <EnvGrid items={env} />
        </section>

        <section id="layout" className="flex scroll-mt-[24px] flex-col items-center gap-[28px] md:gap-[40px]">
          <BandHeading title="Layout" />
          <RepoList rows={layout} className="w-full max-w-[960px]" />
          <PillLinks links={[{ label: "Browse the source", href: site.githubUrl }]} />
        </section>

        <StepRow id="scripting" eyebrow="cra://" title="Scripting the running app" art={<TerminalCard lines={scripting} />}>
          <p>
            Cra registers the <code className="rounded-[6px] bg-black/[0.05] px-[0.4em] py-[0.1em] font-mono text-[0.85em] text-black/75">cra://</code> scheme,
            which is handy for testing without touching the keyboard.
          </p>
          <PillLinks links={[{ label: "Shortcuts", href: "/shortcuts" }]} className="mt-[6px]" />
        </StepRow>

        <StepRow id="data" eyebrow="Data" title="Everything lives in one folder" art={<ArtCard><DataFolderArt /></ArtCard>} flip>
          <p>
            <Text text="Everything lives in `~/Library/Application Support/Cra`: the sidebar and archive as JSON, `keybindings.json`, cached favicons, `chromium.log`, and a Chromium profile folder." />
          </p>
          <p>
            <Text text="Delete it to start over. See [privacy](/privacy) for the full list." />
          </p>
        </StepRow>
      </div>
    </PageShell>
  );
}
