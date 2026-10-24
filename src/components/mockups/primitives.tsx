import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

/* Small building blocks shared by every CSS-drawn screenshot of the app. */

/** A space theme as the sidebar paints it: two colours blended, a name and an emoji. */
export type SpaceTheme = {
  name: string;
  emoji: string;
  from: string;
  to: string;
  dark?: boolean;
};

export const spaceThemes: readonly SpaceTheme[] = [
  { name: "Work", emoji: "🧭", from: "#e3e9ff", to: "#f1f4ff" },
  { name: "Side project", emoji: "🌊", from: "#dff3f0", to: "#eef9f7" },
  { name: "Weekend", emoji: "🪴", from: "#f3e6ff", to: "#faf2ff" },
  { name: "Reading", emoji: "📚", from: "#2a2f45", to: "#1d2033", dark: true },
];

export function SpaceGradient({
  theme,
  className,
  children,
}: {
  theme: SpaceTheme;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn("bg-grain", theme.dark ? "text-white" : "text-foreground", className)}
      style={{ backgroundImage: `linear-gradient(160deg, ${theme.from}, ${theme.to})` }}
    >
      {children}
    </div>
  );
}

/** A fake favicon: a coloured rounded square with a letter. */
export function Favicon({
  letter,
  hue,
  className,
}: {
  letter: string;
  hue: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] text-[9px] leading-none font-bold text-white",
        className,
      )}
      style={{ background: `oklch(0.62 0.16 ${hue})` }}
    >
      {letter}
    </span>
  );
}

export type Tab = { title: string; letter: string; hue: number };

/** One row in the sidebar. */
export function SidebarRow({
  tab,
  active,
  dark,
  trailing,
  className,
}: {
  tab: Tab;
  active?: boolean;
  dark?: boolean;
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[30px] items-center gap-2.5 rounded-lg px-2 text-[13px]",
        active && (dark ? "bg-white/15 shadow-sm" : "bg-white/80 shadow-sm"),
        className,
      )}
    >
      <Favicon letter={tab.letter} hue={tab.hue} />
      <span className="truncate">{tab.title}</span>
      {trailing ? <span className="ml-auto opacity-60">{trailing}</span> : null}
    </div>
  );
}

export function SidebarSectionLabel({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("px-2 pt-3 pb-1 text-[11px] font-semibold tracking-wide uppercase opacity-50", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/** The favourites grid: top apps shared across spaces. */
export function FavoritesGrid({ dark }: { dark?: boolean }) {
  const apps = [
    { letter: "M", hue: 25 },
    { letter: "C", hue: 150 },
    { letter: "G", hue: 250 },
    { letter: "N", hue: 300 },
    { letter: "L", hue: 60 },
    { letter: "F", hue: 200 },
    { letter: "S", hue: 330 },
    { letter: "X", hue: 0 },
  ];
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {apps.map((a) => (
        <div
          key={a.letter}
          className={cn(
            "flex aspect-[1.3] items-center justify-center rounded-lg",
            dark ? "bg-white/10" : "bg-white/55",
          )}
        >
          <Favicon letter={a.letter} hue={a.hue} className="size-5 rounded-md text-[11px]" />
        </div>
      ))}
    </div>
  );
}

/** The url pill at the top of the sidebar. */
export function UrlPill({ dark, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex h-8 items-center gap-2 rounded-lg px-2.5 text-[12.5px]",
        dark ? "bg-white/10" : "bg-white/55",
      )}
    >
      <span className="size-3 rounded-full border-[1.5px] border-current opacity-60" />
      <span className="truncate opacity-80">{children}</span>
    </div>
  );
}

/** The space switcher at the bottom of the sidebar. */
export function SpaceDock({
  themes,
  active,
  dark,
}: {
  themes: readonly SpaceTheme[];
  active: number;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-1 rounded-xl p-1",
        dark ? "bg-white/8" : "bg-black/5",
      )}
    >
      {themes.map((t, i) => (
        <span
          key={t.name}
          title={t.name}
          className={cn(
            "flex size-7 items-center justify-center rounded-lg text-sm transition-transform",
            i === active && (dark ? "bg-white/15" : "bg-white/80 shadow-sm"),
          )}
        >
          {t.emoji}
        </span>
      ))}
    </div>
  );
}

/** Grey wireframe of a web page for the content area. */
export function PageSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full flex-col gap-4 bg-white p-6 sm:p-8", className)} aria-hidden>
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-full bg-muted" />
        <div className="h-3 w-32 rounded bg-muted" />
        <div className="ml-auto h-7 w-20 rounded-full bg-foreground/90" />
      </div>
      <div className="mt-4 h-7 w-3/5 rounded bg-muted" />
      <div className="h-3 w-4/5 rounded bg-muted/70" />
      <div className="h-3 w-2/3 rounded bg-muted/70" />
      <div className="mt-2 grid flex-1 grid-cols-3 gap-3">
        <div className="rounded-xl bg-linear-to-br from-brand/20 to-brand-amber/30" />
        <div className="rounded-xl bg-muted" />
        <div className="rounded-xl bg-muted" />
      </div>
      <div className="h-3 w-1/2 rounded bg-muted/70" />
    </div>
  );
}

/** macOS window chrome: traffic lights, rounded corners and shadow. */
export function WindowFrame({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "shadow-asset relative overflow-hidden rounded-[12px] bg-white ring-1 ring-black/5",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute top-3.5 left-4 z-10 flex gap-2">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}
