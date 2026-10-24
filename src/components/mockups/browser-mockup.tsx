import { cn } from "cn";
import type { ReactNode } from "react";
import {
  FavoritesGrid,
  PageSkeleton,
  SidebarRow,
  SidebarSectionLabel,
  SpaceDock,
  SpaceGradient,
  spaceThemes,
  UrlPill,
  WindowFrame,
  type Tab,
} from "./primitives";

const pinned: Tab[] = [
  { title: "Inbox", letter: "M", hue: 25 },
  { title: "Standup notes", letter: "N", hue: 300 },
  { title: "cra/Sources on GitHub", letter: "G", hue: 250 },
  { title: "Design review", letter: "F", hue: 200 },
];

const today: Tab[] = [
  { title: "CEF window handling – docs", letter: "C", hue: 150 },
  { title: "SwiftUI sidebar performance", letter: "S", hue: 330 },
  { title: "Bricolage Grotesque – Google Fonts", letter: "G", hue: 60 },
];

type BrowserMockupProps = {
  /** Index into spaceThemes. */
  space?: number;
  /** Something to float over the page, e.g. the command bar. */
  overlay?: ReactNode;
  /** Replace the page skeleton. */
  content?: ReactNode;
  className?: string;
};

/**
 * A full Cra window drawn in CSS: sidebar on the left, page on the right.
 * Used as the hero "screenshot" and as the base for step illustrations.
 */
export function BrowserMockup({ space = 0, overlay, content, className }: BrowserMockupProps) {
  const theme = spaceThemes[space];
  const dark = theme.dark;
  return (
    <WindowFrame className={cn("aspect-[16/10] w-full", className)}>
      <SpaceGradient theme={theme} className="flex h-full">
        <aside className="relative z-[2] flex w-[31%] min-w-[180px] max-w-[260px] shrink-0 flex-col gap-2 p-2.5 pt-11 sm:p-3 sm:pt-11">
          <UrlPill dark={dark}>Search or enter URL…</UrlPill>
          <FavoritesGrid dark={dark} />
          <div className="mt-1 flex flex-col gap-0.5">
            {pinned.map((t, i) => (
              <SidebarRow key={t.title} tab={t} dark={dark} active={i === 2} />
            ))}
          </div>
          <div className={cn("mx-2 my-1 h-px", dark ? "bg-white/15" : "bg-black/10")} />
          <SidebarSectionLabel className="pt-0">Today</SidebarSectionLabel>
          <div className="flex flex-col gap-0.5">
            {today.map((t) => (
              <SidebarRow key={t.title} tab={t} dark={dark} />
            ))}
          </div>
          <div className="mt-auto">
            <SpaceDock themes={spaceThemes} active={space} dark={dark} />
          </div>
        </aside>
        <main className="relative z-[2] flex-1 p-2 pl-0">
          <div className="relative h-full overflow-hidden rounded-xl shadow-[0_0_0_1px_oklch(0_0_0/6%)]">
            {content ?? <PageSkeleton />}
            {overlay}
          </div>
        </main>
      </SpaceGradient>
    </WindowFrame>
  );
}
