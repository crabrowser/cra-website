import { Camera, ChevronDown, ChevronsUpDown, CircleMinus, CornerDownRight, Ellipsis, Hammer, Link, Lock, Moon, Pin, Play, Puzzle, RotateCcw, RotateCw, ScanText, Search, Settings, Share, Shield, SlidersHorizontal, SpellCheck, X, KeyRound, NotebookPen, Plus, PictureInPicture2, Columns2, ArrowLeft, ArrowRight } from "lucide-react";
import type { CSSProperties, JSX, ReactNode } from "react";
import type { FeatureArt as FeatureArtKind } from "@/content/site";
import { favorites, studioPinned } from "./demo";
import {
  Canvas,
  ContentCard,
  Favicon,
  FavoritesGrid,
  PageLines,
  palette,
  SidebarRow,
  SpaceBackground,
  SpaceHeader,
  SpaceList,
  Sym,
  themes,
  Toolbar,
  TrafficLights,
  u,
  WindowFrame,
  type Palette,
  type Row,
  type Site,
  type SpaceTheme,
} from "./primitives";

/*
 * Pictures at the bottom of each feature card, cropped by the card and faded
 * out with a mask. Each is a piece of the real interface at the app's sizes.
 */

/** The top of a window, cut off by the card: rounded top corners only. */
function Crop({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <WindowFrame style={{ borderRadius: `${u(16)} ${u(16)} 0 0`, bottom: u(-20), ...style }}>
      {children}
    </WindowFrame>
  );
}

function SpaceColumn({ theme, pinned, x }: { theme: SpaceTheme; pinned: Row[]; x: number }) {
  const p = palette(theme);
  return (
    <Crop style={{ left: u(x), width: u(250), right: "auto" }}>
      <SpaceBackground p={p}>
        <div style={{ padding: `${u(14)} ${u(10)} ${u(3)}` }}>
          <SpaceHeader theme={theme} p={p} />
        </div>
        <SpaceList pinned={pinned} today={[]} p={p} newTab={false} />
      </SpaceBackground>
    </Crop>
  );
}

function SpacesArt() {
  return (
    <Canvas width={790} height={400}>
      <SpaceColumn theme={themes.studio} x={0} pinned={studioPinned.slice(0, 5)} />
      <SpaceColumn
        theme={themes.personal}
        x={270}
        pinned={[
          { kind: "tab", title: "Discover Weekly", site: "spotify", selected: true },
          { kind: "tab", title: "Trip to Lisbon", site: "notion" },
          { kind: "tab", title: "Lisbon – Wikipedia", site: "wikipedia" },
          { kind: "folder", title: "Recipes" },
          { kind: "folder", title: "Taxes 2026" },
        ]}
      />
      <SpaceColumn
        theme={themes.weekend}
        x={540}
        pinned={[
          { kind: "tab", title: "Camping checklist", site: "notion" },
          { kind: "tab", title: "Cabin plans", site: "figma", selected: true },
          { kind: "tab", title: "Hacker News", site: "hackernews" },
          { kind: "folder", title: "Trails" },
        ]}
      />
    </Canvas>
  );
}

/** SidebarSlashView: the 4 x 15 pt slash between a pinned tab's icon and a page it wandered to. */
function PinnedSlash({ p }: { p: Palette }) {
  return (
    <svg viewBox="0 0 4 15" className="shrink-0" style={{ width: u(4), height: u(15) }} aria-hidden>
      <path d="M1 14 3 1" stroke={p.dark ? "rgb(255 255 255 / 0.3)" : "rgb(0 0 0 / 0.3)"} strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

/**
 * A pinned tab away from its page (TabRowView, navigatedAway): the icon, Arc's slash and the page
 * it is on. `onIcon` is the pointer on the icon: the pinned page's favicon stands in, the slash and
 * the close button go, the icon's 36 pt square takes the hover fill and "Back to Pinned URL" fades
 * in under the title; a click there goes back.
 */
function WanderedRow({ p, site, home, title, selected, onIcon }: { p: Palette; site: Site; home: Site; title: string; selected?: boolean; onIcon?: boolean }) {
  return (
    <div
      className="relative flex shrink-0 items-center"
      style={{
        height: u(40),
        borderRadius: u(10),
        paddingLeft: u(8),
        paddingRight: u(6),
        background: selected ? p.selectedFill : undefined,
        boxShadow: selected && !p.dark ? `0 ${u(1)} ${u(5)} rgb(0 0 0 / 0.06)` : undefined,
      }}
    >
      {onIcon ? (
        <span
          className="absolute inset-y-0 left-0"
          style={{ width: u(36), background: p.hoverFill, borderRadius: selected ? `${u(10)} 0 0 ${u(10)}` : u(10) }}
        />
      ) : null}
      <span className="relative flex shrink-0 items-center">
        <Favicon site={onIcon ? home : site} p={p} />
      </span>
      {onIcon ? <span className="shrink-0" style={{ width: u(11) }} /> : (
        <span className="flex shrink-0 items-center" style={{ paddingLeft: u(4), paddingRight: u(5) }}>
          <PinnedSlash p={p} />
        </span>
      )}
      <span className="flex min-w-0 flex-col" style={{ gap: u(1) }}>
        <span className="truncate" style={{ fontSize: u(14) }}>
          {title}
        </span>
        {onIcon ? <span style={{ fontSize: u(11), color: p.textTertiary }}>Back to Pinned URL</span> : null}
      </span>
    </div>
  );
}

function PinnedArt() {
  const p = palette(themes.studio);
  return (
    <Canvas width={330} height={300}>
      <Crop>
        <SpaceBackground p={p}>
          <div style={{ padding: `${u(14)} ${u(10)} ${u(3)}` }}>
            <SpaceHeader theme={themes.studio} p={p} />
          </div>
          <div className="flex flex-col" style={{ padding: `${u(3)} ${u(10)}`, gap: u(1) }}>
            <SidebarRow p={p} row={{ kind: "tab", title: "crabrowser/cra", site: "github" }} />
            <WanderedRow p={p} site="linear" home="notion" title="CRA-112 Little Window sizing" selected onIcon />
            <WanderedRow p={p} site="hackernews" home="hackernews" title="Ask HN: What browser do you use?" />
            <SidebarRow p={p} row={{ kind: "tab", title: "Are.na", site: "arena" }} />
            <SidebarRow p={p} row={{ kind: "tab", title: "Cra - Free, open-source Arc replacement for macOS", site: "cra" }} />
          </div>
        </SpaceBackground>
      </Crop>
    </Canvas>
  );
}

/* Little Window palette (LittlePalette): Arc's dark strip whatever the space. */
const little = {
  bar: "rgb(12 9 28)",
  pill: "rgb(37 34 52)",
  icon: "rgb(110 111 128)",
  text: "rgb(163 161 169)",
  label: "rgb(130 131 146)",
  button: "rgb(5 6 37)",
  border: "rgb(29 30 55)",
  badge: "rgb(23 24 50)",
  badgeText: "rgb(139 140 153)",
};

function LittleArt() {
  return (
    <Canvas width={480} height={400}>
      <Crop style={{ borderRadius: `${u(12)} ${u(12)} 0 0`, background: "#fff" }}>
        <div className="flex items-center" style={{ height: u(46), paddingLeft: u(83), paddingRight: u(7), gap: u(10), background: little.bar }}>
          <div className="relative flex min-w-0 flex-1 items-center" style={{ height: u(30), borderRadius: u(8), background: little.pill }}>
            <span className="flex justify-center" style={{ width: u(34) }}>
              <Sym icon={Search} size={13} weight={2.2} color={little.icon} />
            </span>
            <span className="absolute inset-x-0 truncate text-center" style={{ fontSize: u(13), color: little.text, padding: `0 ${u(70)}` }}>
              linear.app/cra/issue/CRA-112
            </span>
            <span className="ml-auto flex" style={{ gap: u(5), paddingRight: u(2) }}>
              <span className="flex items-center justify-center" style={{ width: u(26), height: u(26) }}>
                <Sym icon={Puzzle} size={15} weight={1.6} color={little.icon} />
              </span>
              <span className="flex items-center justify-center" style={{ width: u(26), height: u(26) }}>
                <Sym icon={Link} size={14} weight={1.6} color={little.icon} />
              </span>
            </span>
          </div>
          <div className="flex shrink-0 items-center overflow-hidden" style={{ height: u(30), borderRadius: u(7), background: little.button, boxShadow: `inset 0 0 0 ${u(1)} ${little.border}` }}>
            <span className="flex items-center whitespace-nowrap" style={{ padding: `0 ${u(8)} 0 ${u(10)}`, fontSize: u(13) }}>
              <span style={{ color: little.label, fontWeight: 500 }}>Open in&nbsp;</span>
              <span style={{ color: "rgb(237 238 255)", fontWeight: 700 }}>Studio</span>
              <span
                className="flex items-center"
                style={{ marginLeft: u(6), height: u(16), padding: `0 ${u(5)}`, borderRadius: u(4), background: little.badge, color: little.badgeText, fontSize: u(11), fontWeight: 500 }}
              >
                ⌘O
              </span>
            </span>
            <span style={{ width: u(1), height: u(30), background: little.border }} />
            <span className="flex items-center justify-center" style={{ width: u(29) }}>
              <Sym icon={ChevronDown} size={10} weight={3} color={little.label} />
            </span>
          </div>
        </div>
        <TrafficLights top={16} left={10} />
        <div style={{ padding: `${u(26)} ${u(30)}` }}>
          <div className="flex items-center" style={{ gap: u(8), marginBottom: u(18) }}>
            <Favicon site="linear" size={18} />
            <span style={{ fontSize: u(15), fontWeight: 600 }}>CRA-112 Little Window remembers its size</span>
          </div>
          <PageLines lines={[100, 94, 72, 0, 88, 96, 60]} />
        </div>
      </Crop>
    </Canvas>
  );
}

/** One pane of a split: its own bar with ← →, the URL, and the pane buttons. */
function Pane({ left, width, host, path, focused, children }: { left: number; width: number; host: string; path: string; focused?: boolean; children: ReactNode }) {
  const dim = "rgb(0 0 0 / 0.6)";
  return (
    <div
      className="absolute flex flex-col overflow-hidden bg-white"
      style={{ left: u(left), width: u(width), top: u(10), bottom: u(10), borderRadius: u(6), boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.08), 0 ${u(1)} ${u(3)} rgb(0 0 0 / 0.05)` }}
    >
      <div className="flex items-center" style={{ height: u(32), gap: u(6), boxShadow: `inset 0 ${u(-1)} 0 rgb(0 0 0 / 0.05)` }}>
        <span className="flex" style={{ paddingLeft: u(2.5) }}>
          {[ArrowLeft, ArrowRight].map((I, i) => (
            <span key={i} className="flex items-center justify-center" style={{ width: u(37), height: u(26), opacity: i ? 0.4 : 1 }}>
              <Sym icon={I} size={15} weight={1.5} color={dim} />
            </span>
          ))}
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center" style={{ gap: u(7), fontSize: u(13) }}>
          <Sym icon={Link} size={12} weight={1.8} color={dim} />
          <span className="truncate">
            <span style={{ color: "rgb(0 0 0 / 0.8)" }}>{host}</span>
            <span style={{ color: dim }}>{path}</span>
          </span>
        </span>
        <span className="flex items-center" style={{ paddingRight: u(4) }}>
          {focused ? (
            <span className="flex items-center justify-center" style={{ width: u(26), height: u(26) }}>
              <Sym icon={Columns2} size={13} weight={1.5} color={dim} />
            </span>
          ) : null}
          <span className="flex items-center justify-center" style={{ width: u(30), height: u(26) }}>
            <Sym icon={X} size={14} weight={1.5} color={dim} />
          </span>
        </span>
      </div>
      <div className="relative min-h-0 flex-1" style={{ padding: `${u(24)} ${u(26)}` }}>
        {children}
      </div>
    </div>
  );
}

function SplitArt() {
  const p = palette(themes.studio);
  const side = 230;
  const pane = (790 - side - 10 - 10) / 2;
  return (
    <Canvas width={790} height={400}>
      <Crop>
        <SpaceBackground p={p}>
          <div className="absolute inset-y-0 left-0" style={{ width: u(side), paddingTop: u(44) }}>
            <div style={{ padding: `0 ${u(10)} ${u(3)}` }}>
              <SpaceHeader theme={themes.studio} p={p} />
            </div>
            <SpaceList
              p={p}
              pinned={[
                { kind: "tab", title: "crabrowser/cra", site: "github" },
                { kind: "tab", title: "Hacker News", site: "hackernews" },
              ]}
              today={[
                {
                  kind: "split",
                  selected: true,
                  panes: [
                    { title: "Web browser", site: "wikipedia" },
                    { title: "CRA-112", site: "linear" },
                  ],
                },
                { kind: "tab", title: "Are.na", site: "arena" },
              ]}
            />
          </div>
          <Pane left={side} width={pane} host="en.wikipedia.org" path="/wiki/Web_browser" focused>
            <div style={{ fontFamily: "Georgia, serif", fontSize: u(22), marginBottom: u(10) }}>Web browser</div>
            <PageLines lines={[0, 100, 96, 90, 98, 70, 94, 88]} />
          </Pane>
          <Pane left={side + pane + 10} width={pane} host="linear.app" path="/cra/issue/CRA-112">
            <div className="flex items-center" style={{ gap: u(8), marginBottom: u(14) }}>
              <Favicon site="linear" size={16} />
              <span style={{ fontSize: u(14), fontWeight: 600 }}>Little Window remembers its size</span>
            </div>
            <PageLines lines={[0, 92, 100, 66, 0, 84, 74]} />
          </Pane>
          <TrafficLights />
        </SpaceBackground>
      </Crop>
    </Canvas>
  );
}

function FoldersArt() {
  const p = palette(themes.reading);
  const side = 300;
  return (
    <Canvas width={680} height={360}>
      <Crop>
        <SpaceBackground p={p}>
          <div className="absolute inset-y-0 left-0" style={{ width: u(side), paddingTop: u(44) }}>
            <div style={{ paddingBottom: u(10) }}>
              <FavoritesGrid sites={favorites} selected={2} p={p} />
            </div>
            <div style={{ padding: `0 ${u(10)} ${u(3)}` }}>
              <SpaceHeader theme={themes.reading} p={p} />
            </div>
            <SpaceList
              p={p}
              newTab={false}
              pinned={[
                { kind: "folder", title: "Launch", open: true },
                { kind: "tab", title: "crabrowser/cra", site: "github", depth: 1 },
                { kind: "tab", title: "Release checklist", site: "notion", depth: 1 },
                { kind: "tab", title: "Launch v2 – Figma", site: "figma", depth: 1 },
                { kind: "folder", title: "Reading list", count: 7 },
                { kind: "folder", title: "Research" },
              ]}
              today={[]}
            />
          </div>
          <ContentCard left={side} toolbar={<Toolbar host="linear.app" path="/cra/view/roadmap" />}>
            <div style={{ padding: `${u(28)} ${u(32)}` }}>
              <PageLines lines={[40, 100, 90, 0, 96, 84]} />
            </div>
          </ContentCard>
          <TrafficLights />
        </SpaceBackground>
      </Crop>
    </Canvas>
  );
}

/** A Picture in Picture button: white semibold glyph, a white disc only under the pointer. */
function PipButton({ icon, diameter, size, hover, label }: { icon: typeof X; diameter: number; size: number; hover?: boolean; label?: string }) {
  return (
    <span className="relative flex items-center justify-center rounded-full" style={{ width: u(diameter), height: u(diameter), background: hover ? "rgb(255 255 255 / 0.2)" : undefined }}>
      <Sym icon={icon} size={size} weight={2.4} color="#fff" fill={icon === Play ? "#fff" : undefined} />
      {label ? (
        <span className="absolute font-semibold text-white" style={{ fontSize: u(7), marginTop: u(1) }}>
          {label}
        </span>
      ) : null}
    </span>
  );
}

function PipArt() {
  const p = palette(themes.personal);
  return (
    <Canvas width={540} height={480}>
      <Crop>
        <SpaceBackground p={p}>
          <div className="absolute inset-y-0 left-0" style={{ width: u(220), paddingTop: u(44) }}>
            <div style={{ padding: `0 ${u(10)} ${u(3)}` }}>
              <SpaceHeader theme={themes.personal} p={p} />
            </div>
            <SpaceList
              p={p}
              newTab={false}
              pinned={[
                { kind: "tab", title: "Discover Weekly", site: "spotify" },
                { kind: "tab", title: "Trip to Lisbon", site: "notion", selected: true },
              ]}
              today={[{ kind: "tab", title: "Big Buck Bunny", site: "globe" }]}
            />
          </div>
          <ContentCard left={220} toolbar={<Toolbar host="notion.so" path="/trip-to-lisbon" />}>
            <div style={{ padding: `${u(26)} ${u(22)}` }}>
              <PageLines lines={[54, 100, 92, 0, 96, 84, 70]} />
            </div>
          </ContentCard>
          <TrafficLights />
        </SpaceBackground>
      </Crop>
      {/* The floating window: bare 16:9 video, 6 pt corners, hover controls over a scrim. */}
      <div
        className="absolute overflow-hidden"
        style={{ right: u(14), top: u(58), width: u(288), height: u(162), borderRadius: u(6), boxShadow: `0 ${u(12)} ${u(34)} rgb(0 0 0 / 0.45), 0 0 0 ${u(0.5)} rgb(0 0 0 / 0.4)` }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #8fc6ef 0%, #cfe7f4 46%, #6aa65a 47%, #3f7b3a 100%)" }} />
        <div className="absolute rounded-[50%]" style={{ left: u(-30), bottom: u(-40), width: u(200), height: u(110), background: "#4e8c43" }} />
        <div className="absolute rounded-[50%]" style={{ right: u(-40), bottom: u(-50), width: u(220), height: u(120), background: "#3b6f34" }} />
        <div className="absolute rounded-full" style={{ right: u(46), top: u(16), width: u(22), height: u(22), background: "#fff6c8" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgb(0 0 0 / 0.45), rgb(0 0 0 / 0.15) 30%, rgb(0 0 0 / 0.15) 70%, rgb(0 0 0 / 0.45))" }} />
        <span className="absolute" style={{ left: u(10), top: u(10) }}>
          <PipButton icon={X} diameter={26} size={12} />
        </span>
        <span className="absolute" style={{ right: u(10), top: u(10) }}>
          <PipButton icon={PictureInPicture2} diameter={26} size={13} />
        </span>
        <span className="absolute inset-0 flex items-center justify-center" style={{ gap: u(18) }}>
          <PipButton icon={RotateCcw} diameter={38} size={17} label="15" />
          <PipButton icon={Play} diameter={48} size={22} hover />
          <PipButton icon={RotateCw} diameter={38} size={17} label="15" />
        </span>
      </div>
    </Canvas>
  );
}

/* Stand-in extension icons: a manifest icon is any small square image. */
const extensions: { name: string; icon: typeof X; bg: string }[] = [
  { name: "Dark Mode", icon: Moon, bg: "#1f2430" },
  { name: "Grammar Check", icon: SpellCheck, bg: "#15a36a" },
  { name: "Password Manager", icon: KeyRound, bg: "#2f6bf0" },
  { name: "Tab Notes", icon: NotebookPen, bg: "#f2a516" },
];

function ExtIcon({ e, size }: { e: (typeof extensions)[number]; size: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center" style={{ width: u(size), height: u(size), borderRadius: u(size * 0.25), background: e.bg }}>
      <Sym icon={e.icon} size={size * 0.55} weight={2.2} color="#fff" />
    </span>
  );
}

/** The toolbar's sliders button: Arc's Site Control Center (SiteControlCenter.swift), light palette. */
const scc = {
  background: "#F4F4F5",
  tile: "rgb(0 0 0 / 0.05)",
  text: "#232325",
  header: "#2A2A2C",
  secondary: "#6E6E73",
  divider: "rgb(0 0 0 / 0.1)",
  accent: "#232325",
  inactive: "#C7C7CC",
};

/** SiteControlCenterMetrics.tile: 48 × 32 pt, 7 pt corners. */
function SccTile({ children, raised, pinned }: { children: ReactNode; raised?: boolean; pinned?: boolean }) {
  return (
    <span
      className="relative flex items-center justify-center"
      style={{
        width: u(48),
        height: u(32),
        borderRadius: u(7),
        background: raised ? "linear-gradient(180deg, #FDFDFD, #EDEDED)" : scc.tile,
        boxShadow: raised ? `inset 0 ${u(1)} 0 #fff, 0 0 0 ${u(0.5)} rgb(0 0 0 / 0.14)` : undefined,
      }}
    >
      {children}
      {pinned ? (
        <span
          className="absolute flex items-center justify-center rounded-full"
          style={{ left: u(37), top: u(21), width: u(14), height: u(14), background: scc.accent, boxShadow: `0 0 0 ${u(1)} ${scc.background}` }}
        >
          <Pin aria-hidden fill="#fff" strokeWidth={0} style={{ width: u(8), height: u(8), color: "#fff", transform: "rotate(45deg)" }} />
        </span>
      ) : null}
    </span>
  );
}

function SccSetting({ icon, title, subtitle, active }: { icon: typeof X; title: string; subtitle: string; active?: boolean }) {
  return (
    <div className="flex items-center" style={{ height: u(33), gap: u(8) }}>
      <span className="flex shrink-0 items-center justify-center rounded-full" style={{ width: u(32), height: u(32), background: active ? scc.accent : scc.inactive }}>
        <Sym icon={icon} size={12} weight={2.2} color={active ? "#fff" : "#3A3A3C"} fill={active ? "#fff" : "#3A3A3C"} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate" style={{ fontSize: u(14), fontWeight: 600, color: scc.text }}>
          {title}
        </span>
        <span style={{ fontSize: u(13), color: scc.secondary }}>{subtitle}</span>
      </span>
    </div>
  );
}

function SccHeader({ children }: { children: ReactNode }) {
  return <div style={{ height: u(17), marginBottom: u(10), fontSize: u(14), fontWeight: 700, color: scc.header }}>{children}</div>;
}

function ExtensionsArt() {
  const dim = "rgb(0 0 0 / 0.6)";
  const pinned = extensions.slice(0, 2);
  // The popover hangs under the sliders button: 430 − 6 pt inset − Split View (34) − half the button (17).
  const button = 430 - 6 - 34 - 17;
  const left = 180;
  return (
    <Canvas width={430} height={450}>
      <Crop style={{ background: "#fff", borderRadius: `${u(6)} ${u(6)} 0 0` }}>
        <div className="flex items-center" style={{ height: u(32), boxShadow: `inset 0 ${u(-1)} 0 rgb(0 0 0 / 0.05)` }}>
          <span className="flex min-w-0 flex-1 items-center justify-center" style={{ gap: u(7), fontSize: u(13) }}>
            <Sym icon={Link} size={12} weight={1.8} color={dim} />
            <span>
              <span style={{ color: "rgb(0 0 0 / 0.8)" }}>docs.google.com</span>
              <span style={{ color: dim }}>/document</span>
            </span>
          </span>
          <span className="flex items-center" style={{ paddingRight: u(6) }}>
            {pinned.map((e) => (
              <span key={e.name} className="flex items-center justify-center" style={{ width: u(34), height: u(26) }}>
                <ExtIcon e={e} size={18} />
              </span>
            ))}
            <span className="flex items-center justify-center" style={{ width: u(34), height: u(26), borderRadius: u(7), background: "rgb(0 0 0 / 0.06)" }}>
              <Sym icon={SlidersHorizontal} size={15} weight={1.6} color={dim} />
            </span>
            <span className="flex items-center justify-center" style={{ width: u(34), height: u(26) }}>
              <Sym icon={Columns2} size={16} weight={1.5} color={dim} />
            </span>
          </span>
        </div>
        <div style={{ padding: `${u(28)} ${u(30)}` }}>
          <PageLines lines={[50, 100, 94, 80, 0, 98, 90, 62]} />
        </div>
      </Crop>
      <div
        className="absolute"
        style={{
          left: u(left),
          top: u(38),
          width: u(236),
          padding: `${u(9)} ${u(10)} ${u(10)}`,
          borderRadius: u(11),
          background: scc.background,
          boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.18), 0 ${u(10)} ${u(30)} rgb(0 0 0 / 0.2)`,
        }}
      >
        <span
          aria-hidden
          className="absolute"
          style={{ left: u(button - left - 9), top: u(-8), width: u(18), height: u(9), background: scc.background, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
        />
        <div className="flex" style={{ gap: u(8), marginBottom: u(11) }}>
          {[Share, Link, Camera, ScanText].map((icon, i) => (
            <SccTile key={i} raised>
              <Sym icon={icon} size={14} weight={1.7} color={scc.text} />
            </SccTile>
          ))}
        </div>
        <SccHeader>Extensions</SccHeader>
        <div className="grid grid-cols-4" style={{ gap: u(8), marginBottom: u(15) }}>
          {extensions.map((e, i) => (
            <SccTile key={e.name} pinned={i < pinned.length}>
              <ExtIcon e={e} size={16} />
            </SccTile>
          ))}
          <SccTile>
            <Sym icon={Plus} size={13} weight={2} color={scc.text} />
          </SccTile>
        </div>
        <SccHeader>Settings</SccHeader>
        <div className="flex flex-col" style={{ gap: u(10) }}>
          <SccSetting icon={Hammer} title="Developer Mode" subtitle="Off" />
          <SccSetting icon={Shield} title="Block Ads & Trackers" subtitle="On" active />
          <SccSetting icon={Settings} title="Automatic Picture-In-Picture" subtitle="Allowed" active />
        </div>
        <div style={{ height: u(1), margin: `${u(13)} 0 ${u(12)}`, background: scc.divider }} />
        <div className="flex items-center justify-between">
          <span className="flex items-center" style={{ height: u(32), padding: `0 ${u(10)}`, gap: u(6), borderRadius: u(8), background: "rgb(0 0 0 / 0.05)", color: scc.text }}>
            <Sym icon={Lock} size={11} weight={2.4} color={scc.text} />
            <span style={{ fontSize: u(14), fontWeight: 600 }}>Secure</span>
          </span>
          <span className="flex items-center justify-center rounded-full" style={{ width: u(32), height: u(32), background: "rgb(0 0 0 / 0.08)" }}>
            <Sym icon={Ellipsis} size={13} weight={2.6} color={scc.text} />
          </span>
        </div>
      </div>
    </Canvas>
  );
}

/* Air Traffic Control (AirTrafficControlView): the 508 × 440 pt sheet, in dark mode as captured. */
const sheet = {
  background: "#2f2d2c",
  control: "rgb(255 255 255 / 0.11)",
  field: "rgb(0 0 0 / 0.18)",
  text: "rgb(255 255 255 / 0.88)",
  secondary: "rgb(255 255 255 / 0.55)",
  divider: "rgb(255 255 255 / 0.1)",
};

/** A pop-up button: the choice and ⌃⌄ at the right end. */
function PopUp({ width, children }: { width: number; children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-center" style={{ width: u(width), height: u(24), padding: `0 ${u(6)} 0 ${u(11)}`, borderRadius: u(6), background: sheet.control, fontSize: u(13) }}>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <Sym icon={ChevronsUpDown} size={10} weight={2.2} color={sheet.text} />
    </span>
  );
}

function RouteLabel({ icon, width, children }: { icon: typeof X; width: number; children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-center" style={{ width: u(width), gap: u(6), fontSize: u(13), color: sheet.secondary }}>
      <Sym icon={icon} size={11} weight={1.8} color={sheet.secondary} />
      {children}
    </span>
  );
}

const routes = [
  { url: "meet.google.com", to: "🎨 Studio" },
  { url: "open.spotify.com", to: "🌱 Personal" },
];

function RoutesArt() {
  return (
    <Canvas width={560} height={380}>
      <Crop style={{ left: u(26), right: u(26), top: u(28), background: sheet.background, color: sheet.text }}>
        <div style={{ padding: `${u(8)} ${u(24)} 0` }}>
          <div className="flex items-center" style={{ height: u(76) }}>
            <span style={{ fontSize: u(13), fontWeight: 700 }}>Air Traffic Control</span>
            <span className="ml-auto flex items-center justify-center" style={{ width: u(122), height: u(28), borderRadius: u(6), background: sheet.control, fontSize: u(13) }}>
              New Route
            </span>
            <span className="flex items-center justify-center" style={{ width: u(32), height: u(32), marginLeft: u(24) }}>
              <Sym icon={X} size={14} weight={1.3} color={sheet.secondary} />
            </span>
          </div>
          <div style={{ height: u(1), background: sheet.divider }} />
          <div className="flex flex-col" style={{ padding: `${u(24)} 0 0 ${u(31)}`, gap: u(24) }}>
            {routes.map((r) => (
              <div key={r.url} className="flex flex-col" style={{ gap: u(4) }}>
                <div className="flex items-center" style={{ gap: u(8) }}>
                  <RouteLabel icon={Link} width={49}>
                    URL
                  </RouteLabel>
                  <PopUp width={110}>Contains</PopUp>
                  <span className="flex items-center" style={{ width: u(210), height: u(24), padding: `0 ${u(7)}`, borderRadius: u(5), background: sheet.field, boxShadow: `inset 0 0 0 ${u(0.5)} rgb(255 255 255 / 0.14)`, fontSize: u(13) }}>
                    {r.url}
                  </span>
                  <CircleMinus aria-hidden fill={sheet.secondary} strokeWidth={2.4} style={{ width: u(15), height: u(15), color: sheet.background }} />
                </div>
                <div className="flex items-center" style={{ gap: u(8), paddingLeft: u(74) }}>
                  <RouteLabel icon={CornerDownRight} width={70}>
                    Open in
                  </RouteLabel>
                  <PopUp width={165}>{r.to}</PopUp>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Crop>
    </Canvas>
  );
}

/* App Icon in Settings ▸ General (AppIconPicker): 56 pt icons on the macOS grid, dark as captured. */
const appIcons = [
  { name: "Segments", src: "/mockups/app-icons/segments.png", selected: true },
  { name: "Midnight", src: "/mockups/app-icons/midnight.png" },
  { name: "Mono", src: "/mockups/app-icons/mono.png" },
  { name: "Violet", src: "/mockups/app-icons/violet.png" },
];

function AppIconArt() {
  // AppIconManager.gridBody: the icon's body is 824 of the canvas's 1024 points.
  const canvas = 56 / (824 / 1024);
  const corner = (56 * 14.3) / 64;
  const card = "rgb(255 255 255 / 0.06)";
  return (
    <Canvas width={380} height={300}>
      <Crop style={{ background: "#2b2928", color: "rgb(255 255 255 / 0.88)" }}>
        <div style={{ padding: `${u(28)} ${u(18)} 0` }}>
          <div style={{ fontSize: u(13), fontWeight: 700, padding: `0 ${u(8)} ${u(8)}` }}>App Icon</div>
          <div style={{ borderRadius: u(12), background: card }}>
            <div className="flex" style={{ padding: `${u(8)} ${u(10)}` }}>
              {[...appIcons, { name: "Custom", src: "", selected: false }].map((icon) => (
                <div key={icon.name} className="flex flex-1 flex-col items-center">
                  <span className="relative flex items-center justify-center" style={{ width: u(canvas), height: u(canvas) }}>
                    {icon.src ? (
                      // eslint-disable-next-line @next/next/no-img-element -- Cra's own app icons, as the picker shows them
                      <img loading="lazy" alt="" src={icon.src} className="size-full" />
                    ) : (
                      <span
                        className="flex items-center justify-center"
                        style={{ width: u(56), height: u(56), borderRadius: u(corner), border: `${u(1.5)} dashed rgb(255 255 255 / 0.3)` }}
                      >
                        <Sym icon={Plus} size={16} weight={1.8} color="rgb(255 255 255 / 0.5)" />
                      </span>
                    )}
                    {icon.selected ? (
                      <span className="absolute" style={{ width: u(64), height: u(64), borderRadius: u(corner + 4), boxShadow: `inset 0 0 0 ${u(2.5)} #0a84ff` }} />
                    ) : null}
                  </span>
                  <span style={{ fontSize: u(11), color: icon.selected ? "rgb(255 255 255 / 0.88)" : "rgb(255 255 255 / 0.55)" }}>{icon.name}</span>
                </div>
              ))}
            </div>
            <div style={{ height: u(1), margin: `0 ${u(10)}`, background: "rgb(255 255 255 / 0.08)" }} />
            <div className="flex items-center justify-between" style={{ height: u(44), padding: `0 ${u(10)}`, fontSize: u(13) }}>
              <span>Your own icon</span>
              <span style={{ padding: `${u(3)} ${u(10)}`, borderRadius: u(6), background: "rgb(255 255 255 / 0.12)" }}>Choose Image…</span>
            </div>
          </div>
        </div>
      </Crop>
    </Canvas>
  );
}

/* Import (ImportFlowViews): the onboarding layout in dark, 215 × 80 browser cards. */
const browsers: { name: string; icon: string; caption?: string }[] = [
  { name: "Arc", icon: "arc", caption: "3 of 4 spaces" },
  { name: "Zen", icon: "zen" },
  { name: "Chrome", icon: "chrome" },
  { name: "Firefox", icon: "firefox" },
  { name: "Safari", icon: "safari" },
];

function BrowserCard({ b, selected }: { b: (typeof browsers)[number]; selected?: boolean }) {
  return (
    <div
      className="relative"
      style={{ width: u(215), height: u(80), borderRadius: u(22), boxShadow: `inset 0 0 0 ${u(0.5)} ${selected ? "rgb(255 255 255 / 0.62)" : "rgb(255 255 255 / 0.37)"}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- the browsers' own app icons, as the import list shows them */}
      <img loading="lazy" alt="" src={`/mockups/browsers/${b.icon}.png`} className="absolute" style={{ left: u(19), top: u(14), width: u(52), height: u(52) }} />
      <div className="absolute flex flex-col justify-center" style={{ left: u(82), top: 0, bottom: 0, gap: u(2) }}>
        <span style={{ fontSize: u(16), fontWeight: 500, color: "rgb(255 255 255 / 0.85)" }}>{b.name}</span>
        {selected && b.caption ? <span style={{ fontSize: u(11), color: "rgb(255 255 255 / 0.55)" }}>{b.caption}</span> : null}
      </div>
      <span
        className="absolute flex items-center justify-center rounded-full"
        style={{ left: u(161.5), top: u(28), width: u(24), height: u(24), boxShadow: `inset 0 0 0 ${u(1.5)} ${selected ? "#fff" : "rgb(255 255 255 / 0.31)"}` }}
      >
        {selected ? <span className="rounded-full bg-white" style={{ width: u(17.5), height: u(17.5) }} /> : null}
      </span>
    </div>
  );
}

function ImportArt() {
  return (
    <Canvas width={504} height={340}>
      <Crop style={{ background: "#000", color: "#fff", borderRadius: `${u(16)} ${u(16)} 0 0` }}>
        <TrafficLights gray top={14} left={14} />
        <div style={{ padding: `${u(52)} ${u(32)} 0` }}>
          <h4 style={{ fontFamily: 'ui-serif, "New York", Georgia, serif', fontSize: u(29), fontWeight: 400, color: "rgb(255 255 255 / 0.85)", lineHeight: 1.2 }}>
            Import now to get connected
          </h4>
          <p style={{ marginTop: u(10), fontSize: u(15), lineHeight: 1.45, color: "rgb(255 255 255 / 0.55)", maxWidth: u(431) }}>
            Import once and stay in your flow. Your spaces, tabs, folders and extensions come with you.
          </p>
          <div className="grid grid-cols-2" style={{ marginTop: u(22), gap: u(10), width: u(440) }}>
            {browsers.map((b, i) => (
              <BrowserCard key={b.name} b={b} selected={i === 0} />
            ))}
          </div>
        </div>
      </Crop>
    </Canvas>
  );
}

const map = {
  spaces: SpacesArt,
  pinned: PinnedArt,
  little: LittleArt,
  split: SplitArt,
  folders: FoldersArt,
  pip: PipArt,
  extensions: ExtensionsArt,
  import: ImportArt,
  routes: RoutesArt,
  appIcon: AppIconArt,
} satisfies Record<FeatureArtKind, () => JSX.Element>;

export function FeatureArt({ kind }: { kind: FeatureArtKind }) {
  const Component = map[kind];
  return <Component />;
}
