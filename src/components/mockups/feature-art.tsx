import { ArrowUpRight, CornerDownLeft, FolderClosed, RotateCcw, Search } from "lucide-react";
import { cn } from "cn";
import type { JSX, ReactNode } from "react";
import type { FeatureArt as FeatureArtKind } from "@/content/site";
import { Kbd } from "@/components/site/kbd";
import {
  Favicon,
  FavoritesGrid,
  SidebarRow,
  SpaceDock,
  SpaceGradient,
  spaceThemes,
  type Tab,
} from "./primitives";

/*
 * Small pictures that sit at the bottom of each feature card, cropped by the
 * card and faded out with a mask like the reference. Each one is a panel
 * drawn from the same sidebar primitives as the big mockups.
 */

function Panel({ className, children, theme = 0 }: { className?: string; children: ReactNode; theme?: number }) {
  return (
    <SpaceGradient
      theme={spaceThemes[theme]}
      className={cn("w-full rounded-t-[12px] p-4 ring-1 ring-black/5", className)}
    >
      <div className="relative z-[2]">{children}</div>
    </SpaceGradient>
  );
}

const rows: Tab[] = [
  { title: "Inbox", letter: "M", hue: 25 },
  { title: "Standup notes", letter: "N", hue: 300 },
  { title: "Design review", letter: "F", hue: 200 },
  { title: "cra/Sources on GitHub", letter: "G", hue: 250 },
];

function SpacesArt() {
  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {spaceThemes.slice(0, 3).map((t, i) => (
        <SpaceGradient key={t.name} theme={t} className="rounded-t-[12px] p-3 ring-1 ring-black/5">
          <div className="relative z-[2] flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold">
              <span>{t.emoji}</span>
              {t.name}
            </div>
            {[0, 1, 2].map((n) => (
              <div key={n} className={cn("h-[20px] rounded-md bg-white/60", n === 1 && "w-4/5", n === 2 && "w-3/5")} />
            ))}
            <SpaceDock themes={spaceThemes} active={i} />
          </div>
        </SpaceGradient>
      ))}
    </div>
  );
}

function PinnedArt() {
  return (
    <Panel>
      <div className="flex flex-col gap-0.5">
        <SidebarRow tab={rows[2]} active trailing={<span className="text-[11px]">pinned</span>} />
        <div className="ml-7 flex items-center gap-2 rounded-lg bg-black/5 px-2 py-1.5 text-[12px] text-black/60">
          <ArrowUpRight className="size-3.5" />
          figma.com/file/launch-v2…
        </div>
        <div className="mt-2 flex w-fit items-center gap-2 rounded-full bg-black px-3 py-1.5 text-[12px] text-white shadow-md">
          <RotateCcw className="size-3.5" />
          Back to pinned page
        </div>
        <SidebarRow tab={rows[0]} className="mt-2" />
        <SidebarRow tab={rows[1]} />
      </div>
    </Panel>
  );
}

function FavoritesArt() {
  return (
    <Panel theme={1}>
      <FavoritesGrid />
      <div className="mt-3 flex flex-col gap-0.5">
        <SidebarRow tab={rows[0]} />
        <SidebarRow tab={rows[3]} />
      </div>
    </Panel>
  );
}

function FoldersArt() {
  return (
    <Panel theme={2}>
      <div className="flex flex-col gap-0.5">
        <div className="flex h-[30px] items-center gap-2.5 rounded-lg px-2 text-[13px] font-semibold">
          <FolderClosed className="size-4 text-black/60" strokeWidth={2} />
          Launch v2
          <span className="ml-auto text-[11px] font-normal opacity-50">4</span>
        </div>
        <div className="ml-4 flex flex-col gap-0.5 border-l border-black/10 pl-2">
          <SidebarRow tab={rows[2]} />
          <SidebarRow tab={rows[1]} active />
          <SidebarRow tab={rows[3]} />
        </div>
        <div className="flex h-[30px] items-center gap-2.5 rounded-lg px-2 text-[13px] font-semibold">
          <FolderClosed className="size-4 text-black/60" strokeWidth={2} />
          Research
          <span className="ml-auto text-[11px] font-normal opacity-50">7</span>
        </div>
        <SidebarRow tab={rows[0]} />
      </div>
    </Panel>
  );
}

const archived: { tab: Tab; when: string }[] = [
  { tab: { title: "Flight options to Lisbon", letter: "K", hue: 60 }, when: "Yesterday" },
  { tab: { title: "oklch() color picker", letter: "O", hue: 300 }, when: "Yesterday" },
  { tab: { title: "CEF forum: OnPreKeyEvent", letter: "C", hue: 150 }, when: "Mon" },
  { tab: { title: "Apple silicon notarization", letter: "A", hue: 25 }, when: "Mon" },
];

function ArchiveArt() {
  return (
    <Panel theme={2}>
      <div className="flex h-8 items-center gap-2 rounded-lg bg-white/60 px-2.5 text-[12.5px] text-black/60">
        <Search className="size-3.5" />
        Search archived tabs
      </div>
      <div className="mt-2 flex flex-col gap-0.5">
        {archived.map((a, i) => (
          <SidebarRow key={a.tab.title} tab={a.tab} active={i === 0} trailing={<span className="text-[11px]">{a.when}</span>} />
        ))}
      </div>
    </Panel>
  );
}

const results: { tab: Tab; kind: string; hot?: boolean }[] = [
  { tab: { title: "Design review", letter: "F", hue: 200 }, kind: "Switch to tab", hot: true },
  { tab: { title: "design-system/tokens.md", letter: "G", hue: 250 }, kind: "Archived" },
  { tab: { title: "Edit Space…", letter: "⌘", hue: 262 }, kind: "Action" },
];

function KeyboardArt() {
  return (
    <div className="w-full rounded-t-[12px] border border-black/5 bg-white p-2 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-2 border-b border-black/5 px-2 py-2 text-[14px]">
        <Search className="size-3.5 text-black/40" />
        <span>
          des<span className="text-black/40">ign review</span>
        </span>
        <span className="h-4 w-px animate-caret bg-hero" />
        <span className="ml-auto flex items-center gap-1">
          <Kbd className="h-6 min-w-6 text-[11px]">⌘</Kbd>
          <Kbd className="h-6 min-w-6 text-[11px]">T</Kbd>
        </span>
      </div>
      <ul className="flex flex-col gap-0.5 pt-1.5">
        {results.map((r) => (
          <li
            key={r.tab.title}
            className={cn("flex items-center gap-2.5 rounded-lg px-2 py-1.5", r.hot && "bg-black text-white")}
          >
            <Favicon letter={r.tab.letter} hue={r.tab.hue} className="size-4" />
            <span className="truncate text-[13px] font-medium">{r.tab.title}</span>
            <span className={cn("ml-auto shrink-0 text-[11px] whitespace-nowrap", r.hot ? "text-white/70" : "text-black/50")}>
              {r.kind}
            </span>
            {r.hot ? <CornerDownLeft className="size-3 opacity-70" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

const map = {
  spaces: SpacesArt,
  pinned: PinnedArt,
  favorites: FavoritesArt,
  folders: FoldersArt,
  archive: ArchiveArt,
  keyboard: KeyboardArt,
} satisfies Record<FeatureArtKind, () => JSX.Element>;

export function FeatureArt({ kind }: { kind: FeatureArtKind }) {
  const Component = map[kind];
  return <Component />;
}
