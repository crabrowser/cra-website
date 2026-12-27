import { ArrowLeft, ArrowRight, Columns2, Folder, Globe, Link, Plus, RotateCw } from "lucide-react";
import { cn } from "cn";
import type { CSSProperties, ReactNode } from "react";
import { LogoMark } from "@/components/site/logo";
import favicons from "@/content/sheets/favicons.json";
import { sheetStyle } from "@/lib/picture-sheet";

/*
 * Cra's interface redrawn in CSS from the app's SwiftUI source (Theme.swift,
 * SidebarRootView, SidebarItemView, ContentToolbarView…) and checked against
 * window captures of a running build. Every size is in the app's points:
 * `u(40)` is 40 pt, and a <Canvas> maps its point width onto whatever width
 * the page gives it, so proportions stay exact at any size.
 */

/** A length in Cra points, scaled to the enclosing <Canvas>. */
export const u = (pt: number) => `calc(var(--u) * ${pt})`;

/** SF Pro on a Mac, like the app; the nearest system face elsewhere. */
const systemFont = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif';

/** A drawing surface `width` × `height` points that scales to its container's width. */
export function Canvas({
  width,
  height,
  className,
  style,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    // `isolate` keeps the window's own layers (traffic lights, overlays) out of the page's stacking order.
    <div className={cn("relative isolate w-full", className)} style={{ aspectRatio: `${width} / ${height}`, containerType: "inline-size", ...style }}>
      <div
        className="absolute inset-0 antialiased"
        style={{ "--u": `calc(100cqw / ${width})`, fontFamily: systemFont, fontSize: u(13), lineHeight: 1.2 } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

/* ── Space themes and the palette Cra derives from them (Theme.swift) ── */

export type SpaceTheme = {
  name: string;
  emoji: string;
  colors: [string, string];
  intensity: number;
  noise: number;
  dark: boolean;
};

/** Real presets from SpaceTheme.presets, under the names the demo spaces use. */
export const themes = {
  studio: { name: "Studio", emoji: "🎨", colors: ["#C7CAFF", "#FFE5E5"], intensity: 0.5, noise: 0.1, dark: false },
  personal: { name: "Personal", emoji: "🌱", colors: ["#1C242B", "#3A3660"], intensity: 0.85, noise: 0.18, dark: true },
  weekend: { name: "Weekend", emoji: "🏕️", colors: ["#0F2420", "#2F6F5E"], intensity: 0.75, noise: 0.18, dark: true },
  reading: { name: "Reading", emoji: "📚", colors: ["#F4F1EA", "#E6DCC8"], intensity: 0.6, noise: 0.15, dark: false },
} satisfies Record<string, SpaceTheme>;

export const spaceOrder: SpaceTheme[] = [themes.studio, themes.personal, themes.weekend, themes.reading];

type RGB = [number, number, number];

const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;
const css = (c: RGB, alpha = 1) =>
  `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(" ")} / ${alpha})`;
const mix = (c: RGB, towardWhite: boolean, amount: number) =>
  c.map((v) => v + ((towardWhite ? 1 : 0) - v) * Math.max(0, Math.min(1, amount))) as RGB;

function hsb([r, g, b]: RGB) {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d > 0.00001) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
    if (h < 0) h += 1;
  }
  return { h, s: max > 0 ? d / max : 0, v: max };
}

function fromHsb(h: number, s: number, v: number): RGB {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  return ([[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]] as RGB[])[i % 6];
}

/** Light-theme ink: the first colour pushed to ~13 % brightness. */
function ink(hex: string) {
  const { h, s, v } = hsb(rgb(hex));
  return fromHsb(h, Math.min(1, s + 0.1), v * 0.135);
}

/** Arc's toolbar band colour, also the folder outline. */
function band(hex: string, dark: boolean) {
  const { h, s, v } = hsb(rgb(hex));
  return dark ? fromHsb(h, s * 0.6, v * 0.8) : fromHsb(h, Math.min(1, s + 0.1), v * 0.46);
}

export type Palette = ReturnType<typeof palette>;

export function palette(theme: SpaceTheme) {
  const { dark, colors } = theme;
  const pull = (1 - theme.intensity) * (dark ? 0.35 : 0.6);
  const base = rgb(colors[0]);
  return {
    dark,
    gradient: `linear-gradient(180deg, ${colors.map((c) => css(mix(rgb(c), !dark, pull))).join(", ")})`,
    textPrimary: dark ? "rgb(255 255 255 / 0.92)" : css(ink(colors[0])),
    textSecondary: dark ? "rgb(255 255 255 / 0.6)" : "rgb(0 0 0 / 0.5)",
    textTertiary: dark ? "rgb(255 255 255 / 0.38)" : "rgb(0 0 0 / 0.38)",
    hoverFill: dark ? "rgb(255 255 255 / 0.07)" : "rgb(0 0 0 / 0.045)",
    selectedFill: dark ? "rgb(255 255 255 / 0.13)" : "rgb(255 255 255 / 0.74)",
    separator: dark ? "rgb(255 255 255 / 0.12)" : "rgb(0 0 0 / 0.09)",
    pillFill: dark ? "rgb(255 255 255 / 0.08)" : "rgb(0 0 0 / 0.045)",
    /** SidebarIconButton glyphs: the sidebar toggle, the library box, "+". */
    glyph: dark ? "rgb(255 255 255 / 0.55)" : "rgb(0 0 0 / 0.26)",
    folderTint: css(band(colors[0], dark)),
    folderFill: css(mix(base, !dark, dark ? 0.25 : 0.8)),
    commandHighlight: dark ? css(mix(base, true, 0.25), 0.55) : css(mix(base, false, 0.45), 0.75),
    noise: theme.noise,
  };
}

/* ── Small parts ── */

/** Cra's grain: random grey pixels multiplied (light) or screened (dark) at noise × 9–10 %. */
export function Grain({ p }: { p: Palette }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        opacity: p.noise * (p.dark ? 0.1 : 0.09),
        mixBlendMode: p.dark ? "screen" : "multiply",
        backgroundSize: u(96),
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='1' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      }}
    />
  );
}

/** Favicons Cra fetched for the demo profile, kept under /public/mockups/favicons and shown from one sheet of them all (scripts/picture-sheets.mjs). */
export type Site =
  | "cra"
  | "github"
  | "figma"
  | "linear"
  | "notion"
  | "spotify"
  | "vercel"
  | "wikipedia"
  | "hackernews"
  | "arena"
  | "apple"
  | "x"
  | "globe";

/** FaviconView: the site icon clipped to 22 % corners, or a globe in the tertiary colour. */
export function Favicon({ site, size = 16, p }: { site: Site; size?: number; p?: Palette }) {
  const box: CSSProperties = { width: u(size), height: u(size), borderRadius: u(size * 0.22) };
  if (site === "globe") {
    return <Globe aria-hidden className="shrink-0" strokeWidth={1.5} style={{ width: u(size), height: u(size), color: p?.textTertiary ?? "rgb(0 0 0 / 0.38)" }} />;
  }
  if (site === "cra") {
    return (
      <span className="flex shrink-0 [&>svg]:size-full" style={box}>
        <LogoMark />
      </span>
    );
  }
  return (
    <span className="relative block shrink-0 overflow-hidden" style={box}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static favicons, no optimisation needed */}
      <img loading="lazy" alt="" src={favicons.src} style={sheetStyle(favicons, site) ?? undefined} />
    </span>
  );
}

/** SF Symbol stand-in: a lucide icon sized to the symbol's point size. */
export function Sym({ icon: Icon, size, color, weight = 1.6, fill }: { icon: typeof Globe; size: number; color?: string; weight?: number; fill?: string }) {
  return <Icon aria-hidden className="shrink-0" strokeWidth={weight} fill={fill ?? "none"} style={{ width: u(size * 1.15), height: u(size * 1.15), color }} />;
}

export function TrafficLights({ top = 16.5, left = 13, gray }: { top?: number; left?: number; gray?: boolean }) {
  const colors = gray ? ["#d0d0d0", "#d0d0d0", "#d0d0d0"] : ["#ff5f57", "#febc2e", "#28c840"];
  return (
    <div className="absolute z-10 flex" style={{ top: u(top), left: u(left), gap: u(10) }}>
      {colors.map((c, i) => (
        <span key={i} className="rounded-full" style={{ width: u(14), height: u(14), background: c, boxShadow: `inset 0 0 0 ${u(0.5)} rgb(0 0 0 / 0.12)` }} />
      ))}
    </div>
  );
}

/** A macOS window: 16 pt corners, hairline and soft shadow. Absolutely fills its parent unless styled. */
export function WindowFrame({ className, style, children }: { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{ borderRadius: u(16), boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.22), 0 ${u(18)} ${u(50)} rgb(0 0 0 / 0.22)`, ...style }}
    >
      {children}
    </div>
  );
}

/** The space tint: the theme gradient top to bottom with Cra's grain. */
export function SpaceBackground({ p, className, style, children }: { p: Palette; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={cn("absolute inset-0", className)} style={{ backgroundImage: p.gradient, color: p.textPrimary, ...style }}>
      <Grain p={p} />
      {children}
    </div>
  );
}

/* ── Sidebar (SidebarRootView, SidebarItemView, FavoritesGrid, SpaceDock) ── */

export type Row =
  | { kind: "tab"; title: string; site: Site; selected?: boolean; hover?: boolean; subtitle?: string; depth?: number; trailing?: ReactNode }
  | { kind: "folder"; title: string; open?: boolean; count?: number; depth?: number }
  | { kind: "split"; panes: { title: string; site: Site }[]; selected?: boolean };

function rowBox(p: Palette, selected?: boolean, hover?: boolean): CSSProperties {
  return {
    height: u(40),
    borderRadius: u(10),
    background: selected ? p.selectedFill : hover ? p.hoverFill : undefined,
    boxShadow: selected && !p.dark ? `0 ${u(1)} ${u(5)} rgb(0 0 0 / 0.06)` : undefined,
  };
}

export function SidebarRow({ row, p }: { row: Row; p: Palette }) {
  if (row.kind === "folder") {
    const depth = row.depth ?? 0;
    return (
      <div className="flex shrink-0 items-center" style={{ ...rowBox(p), paddingLeft: u(8 + depth * 18), gap: u(11) }}>
        <span className="flex justify-center" style={{ width: u(16) }}>
          <Sym icon={Folder} size={16.5} weight={1.5} color={p.folderTint} fill={row.open ? "none" : p.folderFill} />
        </span>
        <span className="truncate" style={{ fontSize: u(14), fontWeight: 500 }}>
          {row.title}
        </span>
        {row.count != null ? (
          <span className="ml-auto" style={{ fontSize: u(11), fontWeight: 500, color: p.textTertiary, paddingRight: u(8) }}>
            {row.count}
          </span>
        ) : null}
      </div>
    );
  }
  if (row.kind === "split") {
    return (
      <div className="flex shrink-0" style={rowBox(p, row.selected)}>
        {row.panes.map((pane, i) => (
          <div key={pane.title} className="flex min-w-0 flex-1">
            {i > 0 ? <span className="shrink-0" style={{ width: u(1), margin: `${u(9)} 0`, background: p.separator }} /> : null}
            <div className="flex min-w-0 flex-1 items-center" style={{ paddingLeft: u(8), paddingRight: u(4), gap: u(8) }}>
              <Favicon site={pane.site} p={p} />
              <span className="truncate" style={{ fontSize: u(14) }}>
                {pane.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  const depth = row.depth ?? 0;
  return (
    <div
      className="flex shrink-0 items-center"
      style={{ ...rowBox(p, row.selected, row.hover), paddingLeft: u(8 + depth * 18), paddingRight: u(6), gap: u(11) }}
    >
      <Favicon site={row.site} p={p} />
      <span className="flex min-w-0 flex-col" style={{ gap: u(1) }}>
        <span className="truncate" style={{ fontSize: u(14) }}>
          {row.title}
        </span>
        {row.subtitle ? (
          <span className="truncate" style={{ fontSize: u(11), color: p.textTertiary }}>
            {row.subtitle}
          </span>
        ) : null}
      </span>
      {row.trailing ? <span className="ml-auto flex shrink-0 items-center">{row.trailing}</span> : null}
    </div>
  );
}

/** The 22–28 pt hover square used by the sidebar's small buttons. */
export function SidebarIconButton({ icon, p, size = 28, iconSize = 13, hover }: { icon: typeof Globe; p: Palette; size?: number; iconSize?: number; hover?: boolean }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{ width: u(size), height: u(Math.min(size, 28)), borderRadius: u(7), background: hover ? p.hoverFill : undefined }}
    >
      <Sym icon={icon} size={iconSize} weight={1.9} color={p.glyph} />
    </span>
  );
}

export function FavoritesGrid({ sites, selected, p }: { sites: Site[]; selected?: number; p: Palette }) {
  return (
    <div className="grid grid-cols-4" style={{ gap: u(8), padding: `0 ${u(8)}` }}>
      {sites.map((site, i) => (
        <div
          key={site + i}
          className="flex items-center justify-center"
          style={{
            height: u(47),
            borderRadius: u(13),
            background: i === selected ? (p.dark ? "rgb(255 255 255 / 0.13)" : "rgb(255 255 255 / 0.38)") : p.pillFill,
            boxShadow: i === selected ? `inset 0 0 0 ${u(2)} ${p.dark ? "rgb(255 255 255 / 0.14)" : "rgb(0 0 0 / 0.17)"}` : undefined,
          }}
        >
          <Favicon site={site} size={20} p={p} />
        </div>
      ))}
    </div>
  );
}

export function SpaceHeader({ theme, p }: { theme: SpaceTheme; p: Palette }) {
  return (
    <div className="flex items-center" style={{ height: u(31), padding: `0 ${u(7)}`, gap: u(8) }}>
      <span style={{ fontSize: u(12) }}>{theme.emoji}</span>
      <span className="truncate" style={{ fontSize: u(14), fontWeight: 500, color: p.textSecondary }}>
        {theme.name}
      </span>
    </div>
  );
}

export function NewTabRow({ p }: { p: Palette }) {
  return (
    <div className="flex shrink-0 items-center" style={{ height: u(40), paddingLeft: u(8), gap: u(9), color: p.textSecondary }}>
      <span className="flex justify-center" style={{ width: u(16) }}>
        <Sym icon={Plus} size={13} weight={2} />
      </span>
      <span style={{ fontSize: u(14) }}>New Tab</span>
    </div>
  );
}

/** Pinned, the hairline, today and New Tab: the scrolling part of a space. */
export function SpaceList({ pinned, today, p, newTab = true }: { pinned: Row[]; today: Row[]; p: Palette; newTab?: boolean }) {
  return (
    <div className="flex flex-col" style={{ paddingTop: u(3) }}>
      <div className="flex flex-col" style={{ padding: `0 ${u(10)}`, gap: u(1), minHeight: u(8) }}>
        {pinned.map((r, i) => (
          <SidebarRow key={i} row={r} p={p} />
        ))}
      </div>
      <div className="flex items-center" style={{ height: u(18), padding: `0 ${u(20)}` }}>
        <span className="w-full" style={{ height: u(1), background: p.separator, opacity: today.length ? 1 : 0 }} />
      </div>
      <div className="flex flex-col" style={{ padding: `0 ${u(10)}`, gap: u(1) }}>
        {today.map((r, i) => (
          <SidebarRow key={i} row={r} p={p} />
        ))}
        {newTab ? <NewTabRow p={p} /> : null}
      </div>
    </div>
  );
}

/** Arc's Library glyph: a box with a small puff of confetti. */
function LibraryGlyph({ p }: { p: Palette }) {
  return (
    <span className="flex shrink-0 items-center justify-center" style={{ width: u(28), height: u(28) }}>
      <svg viewBox="0 0 28 28" style={{ width: u(28), height: u(28) }} aria-hidden>
        <g fill={p.glyph}>
          <rect x="7" y="13" width="14" height="11" rx="2.5" />
          <path d="M11.2 11.6a2.3 2.3 0 0 1 .3-4.5 3 3 0 0 1 5.6-.4 2 2 0 0 1 .4 3.9z" />
          <circle cx="19.6" cy="7" r="1" />
          <path d="M21.5 9.2l1.6 2.6h-3.2z" />
        </g>
        <rect x="11.5" y="15.4" width="5" height="1.6" rx="0.8" fill={p.dark ? "rgb(0 0 0 / 0.5)" : "rgb(255 255 255 / 0.7)"} />
      </svg>
    </span>
  );
}

export function SpaceDock({ active, p, spaces = spaceOrder }: { active: number; p: Palette; spaces?: SpaceTheme[] }) {
  return (
    <div className="flex items-center" style={{ height: u(36), padding: `0 ${u(10)}`, marginTop: u(8), marginBottom: u(6) }}>
      <LibraryGlyph p={p} />
      {/* SpaceDock.cell: 34 × 32 pt cells side by side with no gap, like Arc's dock. */}
      <div className="flex flex-1 items-center justify-center">
        {spaces.map((s, i) => (
          <span
            key={s.name}
            className="flex items-center justify-center"
            style={{ width: u(34), height: u(32), fontSize: u(13), opacity: i === active ? 1 : 0.45, filter: i === active ? undefined : "saturate(0.2)" }}
          >
            {s.emoji}
          </span>
        ))}
      </div>
      <SidebarIconButton icon={Plus} p={p} />
    </div>
  );
}

/** The whole left column: title row, favorites, space header, list and dock. */
export function Sidebar({
  theme,
  favorites,
  selectedFavorite,
  pinned,
  today,
  width,
  active,
}: {
  theme: SpaceTheme;
  favorites?: Site[];
  selectedFavorite?: number;
  pinned: Row[];
  today: Row[];
  width: number;
  active: number;
}) {
  const p = palette(theme);
  return (
    <div className="absolute inset-y-0 left-0 flex flex-col" style={{ width: u(width), color: p.textPrimary }}>
      <div className="shrink-0" style={{ height: u(44) }} />
      {favorites ? (
        <div className="shrink-0" style={{ paddingBottom: u(10) }}>
          <FavoritesGrid sites={favorites} selected={selectedFavorite} p={p} />
        </div>
      ) : null}
      <div className="shrink-0" style={{ padding: `0 ${u(10)} ${u(3)}` }}>
        <SpaceHeader theme={theme} p={p} />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        <SpaceList pinned={pinned} today={today} p={p} />
      </div>
      <SpaceDock active={active} p={p} />
    </div>
  );
}

/* ── Content card and toolbar (ShellView, ContentToolbarView) ── */

function ToolIcon({ icon, color, width = 37, size = 15, disabled }: { icon: typeof Globe; color: string; width?: number; size?: number; disabled?: boolean }) {
  return (
    <span className="flex shrink-0 items-center justify-center" style={{ width: u(width), height: u(26), opacity: disabled ? 0.4 : 1 }}>
      <Sym icon={icon} size={size} weight={1.5} color={color} />
    </span>
  );
}

/**
 * The 32 pt bar on top of a page: sidebar toggle, ← → ↻ at a 37 pt pitch, the
 * friendly URL in the middle (host bright, path dim) and Split View at the
 * right. It takes the page's theme-color when the page declares one.
 */
export function Toolbar({
  host,
  path = "",
  themeColor,
  canGoBack = true,
  canGoForward = false,
  trailing,
}: {
  host: string;
  path?: string;
  themeColor?: string;
  canGoBack?: boolean;
  canGoForward?: boolean;
  trailing?: ReactNode;
}) {
  const light = themeColor ? luminance(themeColor) > 0.6 : true;
  const fg = light ? "rgb(0 0 0 / 0.8)" : "#E4E0D4";
  const dim = light ? "rgb(0 0 0 / 0.6)" : "rgb(240 230 204 / 0.9)";
  return (
    <div
      className="relative flex shrink-0 items-center"
      style={{ height: u(32), gap: u(6), background: themeColor ?? "#fff", boxShadow: `inset 0 ${u(-1)} 0 ${light ? "rgb(0 0 0 / 0.05)" : "rgb(255 255 255 / 0.05)"}` }}
    >
      <div className="flex shrink-0" style={{ paddingLeft: u(11.5) }}>
        <span className="flex shrink-0 items-center justify-center" style={{ width: u(37), height: u(26) }}>
          <SidebarLeftGlyph color={dim} />
        </span>
        <ToolIcon icon={ArrowLeft} color={dim} disabled={!canGoBack} />
        <ToolIcon icon={ArrowRight} color={dim} disabled={!canGoForward} />
        <ToolIcon icon={RotateCw} color={dim} />
      </div>
      <div className="flex min-w-0 flex-1 justify-center">
        <span className="flex min-w-0 items-center" style={{ gap: u(7), height: u(28), padding: `0 ${u(10)}` }}>
          <Sym icon={Link} size={12} weight={1.8} color={dim} />
          <span className="truncate" style={{ fontSize: u(13) }}>
            <span style={{ color: fg }}>{host}</span>
            <span style={{ color: dim }}>{path}</span>
          </span>
        </span>
      </div>
      <div className="flex shrink-0 items-center" style={{ paddingRight: u(6) }}>
        {trailing}
        <ToolIcon icon={Columns2} color={dim} width={34} size={16} />
      </div>
    </div>
  );
}

/** SF Symbol sidebar.left: a wide rounded frame with the list pane on the left. */
function SidebarLeftGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 22 17" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" style={{ width: u(19.5), height: u(15) }} aria-hidden>
      <rect x="0.75" y="0.75" width="20.5" height="15.5" rx="3.5" />
      <path d="M7.5 1v15M3.3 4.6h1.8M3.3 7.3h1.8" />
    </svg>
  );
}

function luminance(hex: string) {
  const [r, g, b] = rgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The page card: flush with the sidebar, 10 pt from the other window edges, 6 pt corners. */
export function ContentCard({ left, toolbar, children, className }: { left: number; toolbar?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div
      className={cn("absolute flex flex-col overflow-hidden bg-white", className)}
      style={{ left: u(left), top: u(10), right: u(10), bottom: u(10), borderRadius: u(6), boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.08), 0 ${u(1)} ${u(3)} rgb(0 0 0 / 0.05)` }}
    >
      {toolbar}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/** Grey text lines standing in for an ordinary web page. */
export function PageLines({ lines = [60, 100, 92, 70], className, dark }: { lines?: number[]; className?: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col", className)} style={{ gap: u(9) }} aria-hidden>
      {lines.map((w, i) => (
        <span
          key={i}
          className="block"
          style={{ width: `${w}%`, height: u(i === 0 ? 14 : 8), borderRadius: u(3), background: dark ? "rgb(255 255 255 / 0.14)" : i === 0 ? "rgb(0 0 0 / 0.14)" : "rgb(0 0 0 / 0.07)" }}
        />
      ))}
    </div>
  );
}
