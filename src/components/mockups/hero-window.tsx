import { ChevronLeft, ChevronRight, PanelLeft, RotateCw, Search } from "lucide-react";
import { AppIcon } from "@/components/site/logo";
import { Kbd } from "@/components/site/kbd";
import {
  FavoritesGrid,
  SidebarRow,
  SidebarSectionLabel,
  SpaceDock,
  SpaceGradient,
  spaceThemes,
  WindowFrame,
  type SpaceTheme,
  type Tab,
} from "./primitives";

const heroTheme: SpaceTheme = { name: "Work", emoji: "🧭", from: "#dbe4ff", to: "#eef2ff" };

const pinned: Tab[] = [
  { title: "Inbox", letter: "M", hue: 25 },
  { title: "Standup notes", letter: "N", hue: 300 },
  { title: "cra/Sources on GitHub", letter: "G", hue: 250 },
  { title: "Design review", letter: "F", hue: 200 },
];

const today: Tab[] = [
  { title: "CEF window handling – docs", letter: "C", hue: 150 },
  { title: "SwiftUI sidebar performance", letter: "S", hue: 330 },
];

/**
 * The hero "screenshot": a Cra window on its new-tab page, tinted in the hero
 * colour. Sized by the parent; keeps a 16:10 frame.
 */
export function HeroWindow({ className }: { className?: string }) {
  return (
    <WindowFrame className={`aspect-[16/10] w-full rounded-[clamp(6px,1.1vw,16px)] ring-black/10 ${className ?? ""}`}>
      <SpaceGradient theme={heroTheme} className="flex h-full">
        <aside className="relative z-[2] flex w-[26%] min-w-[120px] max-w-[250px] shrink-0 flex-col gap-[1.5%] p-[1.2%] pt-[max(34px,4.2%)]">
          <FavoritesGrid />
          <div className="mt-1 flex flex-col gap-0.5">
            {pinned.map((t) => (
              <SidebarRow key={t.title} tab={t} className="h-[clamp(18px,2.2vw,30px)] text-[clamp(8px,0.95vw,13px)]" />
            ))}
          </div>
          <div className="mx-2 my-1 h-px bg-black/10" />
          <SidebarSectionLabel className="pt-0 text-[clamp(7px,0.8vw,11px)]">Today</SidebarSectionLabel>
          <div className="flex flex-col gap-0.5">
            {today.map((t) => (
              <SidebarRow key={t.title} tab={t} className="h-[clamp(18px,2.2vw,30px)] text-[clamp(8px,0.95vw,13px)]" />
            ))}
          </div>
          <div className="mt-auto">
            <SpaceDock themes={spaceThemes} active={0} />
          </div>
        </aside>
        <main className="relative z-[2] flex-1 p-[0.9%] pl-0">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[clamp(4px,0.8vw,10px)] bg-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-[1.6%] px-[1.6%] pt-[1.4%] text-black/40">
              <PanelLeft className="size-[clamp(10px,1.1vw,16px)]" strokeWidth={1.75} />
              <ChevronLeft className="ml-[1%] size-[clamp(10px,1.1vw,16px)]" strokeWidth={1.75} />
              <ChevronRight className="size-[clamp(10px,1.1vw,16px)]" strokeWidth={1.75} />
              <RotateCw className="size-[clamp(9px,1vw,14px)]" strokeWidth={1.75} />
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-[4%] px-[8%] pb-[6%]">
              <AppIcon className="size-[clamp(28px,5vw,72px)] drop-shadow-[0_8px_16px_rgba(0,0,0,0.18)]" />
              <div className="flex w-full max-w-[640px] flex-col gap-[6%] rounded-[clamp(8px,1.2vw,18px)] border border-black/5 bg-white p-[2.4%] shadow-[0_6px_20px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)]">
                <div className="flex items-center gap-[2%] text-[clamp(9px,1.3vw,18px)] text-black/40">
                  <Search className="size-[1em]" strokeWidth={2} />
                  <span>Search or enter URL…</span>
                  <span className="h-[1.1em] w-px animate-caret bg-hero" />
                </div>
                <div className="flex items-center justify-between pt-[3%]">
                  <span className="flex items-center gap-1 text-[clamp(7px,0.85vw,12px)] text-black/40">
                    <Kbd className="h-[1.7em] min-w-[1.7em] text-[0.9em]">⌘</Kbd>
                    <Kbd className="h-[1.7em] min-w-[1.7em] text-[0.9em]">T</Kbd>
                    <span className="ml-1">from anywhere</span>
                  </span>
                  <span className="flex size-[clamp(14px,1.8vw,26px)] items-center justify-center rounded-full bg-black/5 text-black/40">
                    ↑
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </SpaceGradient>
    </WindowFrame>
  );
}
