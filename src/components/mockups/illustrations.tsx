import { Clock, CornerDownLeft, Search } from "lucide-react";
import { cn } from "cn";
import type { JSX } from "react";
import type { Illustration } from "@/content/site";
import { Kbd } from "@/components/site/kbd";
import { BrowserMockup } from "./browser-mockup";
import {
  Favicon,
  SidebarRow,
  SpaceDock,
  SpaceGradient,
  spaceThemes,
  WindowFrame,
  type Tab,
} from "./primitives";

/* One illustration per numbered step. Each is a self-contained picture. */

function SpacesIllustration() {
  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {spaceThemes.map((theme, i) => (
          <WindowFrame
            key={theme.name}
            className={cn(
              "aspect-[5/4] rounded-xl sm:rounded-2xl",
              i % 2 === 1 ? "translate-y-4" : "",
            )}
          >
            <SpaceGradient theme={theme} className="flex h-full flex-col p-3 pt-9">
              <div
                className={cn(
                  "mb-2 flex items-center gap-2 text-[13px] font-semibold",
                )}
              >
                <span className="text-base">{theme.emoji}</span>
                {theme.name}
              </div>
              <div className="flex flex-col gap-1">
                {[0, 1, 2].map((n) => (
                  <div
                    key={n}
                    className={cn(
                      "h-[22px] rounded-md",
                      theme.dark ? "bg-white/10" : "bg-white/60",
                      n === 0 && "w-full",
                      n === 1 && "w-4/5",
                      n === 2 && "w-3/5",
                    )}
                  />
                ))}
              </div>
              <div className="mt-auto">
                <SpaceDock themes={spaceThemes} active={i} dark={theme.dark} />
              </div>
            </SpaceGradient>
          </WindowFrame>
        ))}
      </div>
      <div className="absolute -right-2 -bottom-3 flex items-center gap-1 rounded-full border bg-card px-3 py-1.5 text-xs font-medium shadow-lg sm:-right-4">
        <Kbd>⌃</Kbd>
        <Kbd>1–9</Kbd>
        <span className="ml-1 text-muted-foreground">switch space</span>
      </div>
    </div>
  );
}

const results: { tab: Tab; kind: string; hot?: boolean }[] = [
  { tab: { title: "Design review", letter: "F", hue: 200 }, kind: "Switch to tab", hot: true },
  { tab: { title: "design-system/tokens.md", letter: "G", hue: 250 }, kind: "Archived · 2 days ago" },
  { tab: { title: "Design tokens – Tailwind docs", letter: "T", hue: 195 }, kind: "History" },
  { tab: { title: "Edit Space…", letter: "⌘", hue: 262 }, kind: "Action" },
];

function CommandBar() {
  return (
    <div className="absolute inset-x-[5%] top-[10%] rounded-2xl border border-black/5 bg-white/90 shadow-[0_24px_60px_-20px_oklch(0.2_0.03_262/45%)] backdrop-blur-xl xl:inset-x-[12%]">
      <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 text-[15px]">
        <Search className="size-4 text-muted-foreground" />
        <span>
          des<span className="text-muted-foreground">ign review</span>
        </span>
        <span className="h-4.5 w-0.5 animate-caret bg-brand" />
      </div>
      <ul className="flex flex-col gap-0.5 p-1.5">
        {results.map((r) => (
          <li
            key={r.tab.title}
            className={cn(
              "flex items-center gap-3 rounded-xl px-2.5 py-2",
              r.hot && "bg-foreground text-background",
            )}
          >
            <Favicon letter={r.tab.letter} hue={r.tab.hue} className="size-5 rounded-md" />
            <span className="truncate text-[13.5px] font-medium">{r.tab.title}</span>
            <span className={cn("ml-auto shrink-0 text-xs whitespace-nowrap", r.hot ? "text-background/70" : "text-muted-foreground")}>
              {r.kind}
            </span>
            {r.hot ? <CornerDownLeft className="size-3.5 opacity-70" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CommandBarIllustration() {
  return <BrowserMockup space={1} overlay={<CommandBar />} />;
}

const archived: { tab: Tab; when: string; reason: string }[] = [
  { tab: { title: "Flight options to Lisbon", letter: "K", hue: 60 }, when: "Yesterday", reason: "Auto · 7 days" },
  { tab: { title: "oklch() color picker", letter: "O", hue: 300 }, when: "Yesterday", reason: "Closed" },
  { tab: { title: "CEF forum: OnPreKeyEvent", letter: "C", hue: 150 }, when: "Mon", reason: "Cleared Today" },
  { tab: { title: "Apple silicon notarization", letter: "A", hue: 25 }, when: "Mon", reason: "Auto · 7 days" },
  { tab: { title: "Bricolage Grotesque specimen", letter: "G", hue: 250 }, when: "Sun", reason: "Closed" },
];

function ArchiveIllustration() {
  const theme = spaceThemes[2];
  return (
    <WindowFrame className="aspect-[16/10] w-full">
      <SpaceGradient theme={theme} className="flex h-full flex-col p-4 pt-11 sm:p-6 sm:pt-12">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-sans text-sm font-semibold tracking-normal">Archived tabs</h3>
          <div className="flex items-center gap-1 text-[11px] opacity-60">
            <Clock className="size-3" />
            Archive after 7 days
          </div>
        </div>
        <div className="flex h-8 items-center gap-2 rounded-lg bg-white/60 px-2.5 text-[12.5px] opacity-80">
          <Search className="size-3.5" />
          Search archived tabs
        </div>
        <ul className="mt-2 flex flex-col gap-0.5 overflow-hidden">
          {archived.map((a, i) => (
            <li key={a.tab.title}>
              <SidebarRow
                tab={a.tab}
                active={i === 0}
                trailing={
                  <span className="flex items-center gap-2 text-[11px]">
                    <span className="hidden sm:inline">{a.reason}</span>
                    <span>{a.when}</span>
                  </span>
                }
              />
            </li>
          ))}
        </ul>
        <p className="mt-auto text-[11px] opacity-50">Tabs you close end up here.</p>
      </SpaceGradient>
    </WindowFrame>
  );
}

const map = {
  spaces: SpacesIllustration,
  commandBar: CommandBarIllustration,
  archive: ArchiveIllustration,
} satisfies Record<Illustration, () => JSX.Element>;

export function StepIllustration({ kind }: { kind: Illustration }) {
  const Component = map[kind];
  return <Component />;
}
