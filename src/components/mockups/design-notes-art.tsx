import type { CSSProperties, ReactNode } from "react";
import { Pin } from "lucide-react";
import { brandColours } from "@/components/site/brand-marks";
import { favorites } from "./demo";
import { Canvas, Favicon, palette, Sidebar, SpaceBackground, Sym, themes, TrafficLights, u, WindowFrame, type Row, type Site, type SpaceTheme } from "./primitives";

/*
 * Pictures for /design-notes, sized like guide-art's and trust-art's cards so they sit
 * in an ArtCard. Each draws only what its note says: the sidebar's three layers in the
 * mark's colours, the space themes, the archive with the reasons tabs leave, and the
 * notes on Arc in the repository.
 */

const card = (width: number) => ({ width, height: Math.round((width * 300) / 335) });
const ink = (a: number) => `rgb(0 0 0 / ${a})`;
const hairline = `0 0 0 ${u(0.5)} ${ink(0.14)}`;
const windowShadow = `${hairline}, 0 ${u(18)} ${u(50)} ${ink(0.14)}`;

/** A window placed in points, running off the card where its size says so. */
function Placed({ x, y, w, h, children, style }: { x: number; y: number; w: number; h: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <WindowFrame style={{ left: u(x), top: u(y), width: u(w), height: u(h), right: "auto", bottom: "auto", ...style }}>
      {children}
    </WindowFrame>
  );
}

/* ── A sidebar, not a strip ── */

const layersPinned: Row[] = [
  { kind: "tab", title: "VictorKildahl/cra", site: "github" },
  { kind: "tab", title: "Release checklist", site: "notion" },
];
const layersToday: Row[] = [
  { kind: "tab", title: "Instrument Serif – Google Fonts", site: "globe", selected: true },
  { kind: "tab", title: "Hacker News", site: "hackernews" },
];

/**
 * The Studio sidebar with its three layers marked in the mark's colours. The bands
 * follow the sidebar's own metrics: 44 pt title row, two rows of 47 pt favorites,
 * the 31 pt space header, then 40 pt rows with the 18 pt hairline between pinned and Today.
 */
export function SidebarLayersArt() {
  const top = 22;
  const bands = [
    { title: "Favorites", body: "Shared by every space", colour: brandColours.l1, from: top + 44, to: top + 146 },
    { title: "Pinned", body: "Belong to a space, keep a home URL", colour: brandColours.l3, from: top + 193, to: top + 274 },
    { title: "Today", body: "Where everything else lands", colour: brandColours.l2, from: top + 292, to: top + 373 },
  ];
  return (
    <Canvas {...card(460)}>
      <Placed x={28} y={top} w={268} h={470}>
        <SpaceBackground p={palette(themes.studio)}>
          <Sidebar theme={themes.studio} width={268} favorites={favorites} pinned={layersPinned} today={layersToday} active={0} />
          <TrafficLights />
        </SpaceBackground>
      </Placed>
      {bands.map((b) => (
        <div key={b.title} className="absolute flex" style={{ left: u(308), right: u(12), top: u(b.from), height: u(b.to - b.from), gap: u(12) }}>
          <span className="shrink-0 rounded-full" style={{ width: u(3), background: b.colour }} />
          <span className="flex flex-col justify-center" style={{ gap: u(3) }}>
            <span style={{ fontSize: u(14), fontWeight: 600, color: ink(0.85) }}>{b.title}</span>
            <span style={{ fontSize: u(11.5), lineHeight: 1.3, color: ink(0.5) }}>{b.body}</span>
          </span>
        </div>
      ))}
    </Canvas>
  );
}

/* ── Spaces are contexts, not folders ── */

function ThemeTile({ theme, x, y }: { theme: SpaceTheme; x: number; y: number }) {
  const p = palette(theme);
  return (
    <Placed x={x} y={y} w={180} h={158}>
      <SpaceBackground p={p}>
        <div className="absolute flex items-center" style={{ left: u(14), top: u(14), gap: u(8) }}>
          <span style={{ fontSize: u(13) }}>{theme.emoji}</span>
          <span style={{ fontSize: u(14), fontWeight: 500, color: p.textSecondary }}>{theme.name}</span>
        </div>
        <div className="absolute flex flex-col" style={{ left: u(10), right: u(10), top: u(48), gap: u(4) }}>
          <span style={{ height: u(30), borderRadius: u(9), background: p.selectedFill }} />
          {[70, 52].map((w) => (
            <span key={w} className="flex items-center" style={{ height: u(26), paddingLeft: u(10), gap: u(9) }}>
              <span style={{ width: u(14), height: u(14), borderRadius: u(4), background: p.pillFill }} />
              <span style={{ width: `${w}%`, height: u(6), borderRadius: u(3), background: p.separator }} />
            </span>
          ))}
        </div>
        <span className="absolute" style={{ left: u(14), bottom: u(12), fontSize: u(11), color: p.textTertiary }}>
          {theme.dark ? "Dark" : "Light"}
        </span>
      </SpaceBackground>
    </Placed>
  );
}

/** The four demo spaces' themes side by side: a gradient pulled toward white or black, with grain. */
export function SpaceThemesArt() {
  return (
    <Canvas {...card(460)}>
      <ThemeTile theme={themes.studio} x={40} y={36} />
      <ThemeTile theme={themes.personal} x={240} y={36} />
      <ThemeTile theme={themes.weekend} x={40} y={216} />
      <ThemeTile theme={themes.reading} x={240} y={216} />
    </Canvas>
  );
}

/* ── Tabs should expire ── */

const archived: { title: string; site: Site; reason: string }[] = [
  { title: "Hacker News", site: "hackernews", reason: "Closed by hand" },
  { title: "Tram 28 timetable", site: "globe", reason: "Cleared from Today" },
  { title: "Lisbon – Wikipedia", site: "wikipedia", reason: "Expired" },
  { title: "Cabin plans", site: "figma", reason: "Removed with a space" },
];

/** The archive keeping each tab with the reason it left, and the one kind of tab that never goes. */
export function ArchiveReasonsArt() {
  const row = 52;
  return (
    <Canvas {...card(460)}>
      <div className="absolute overflow-hidden bg-white" style={{ left: u(36), top: u(44), width: u(388), height: u(46 + row * archived.length + 8), borderRadius: u(14), boxShadow: windowShadow }}>
        <div className="relative flex items-center justify-center" style={{ height: u(46), background: "#f6f6f6", borderBottom: `${u(0.5)} solid ${ink(0.1)}` }}>
          <TrafficLights top={16} left={16} />
          <span style={{ fontSize: u(13.5), fontWeight: 600, color: ink(0.75) }}>Archive</span>
        </div>
        {archived.map((a, i) => (
          <div key={a.title} className="flex items-center" style={{ height: u(row), padding: `0 ${u(16)}`, gap: u(11), borderTop: i ? `${u(0.5)} solid ${ink(0.07)}` : undefined }}>
            <Favicon site={a.site} />
            <span className="min-w-0 flex-1 truncate" style={{ fontSize: u(13.5), color: ink(0.82) }}>
              {a.title}
            </span>
            <span
              className="flex shrink-0 items-center"
              style={{ gap: u(6), height: u(24), padding: `0 ${u(10)}`, borderRadius: u(12), background: ink(0.045), fontSize: u(11.5), color: ink(0.6) }}
            >
              <span className="rounded-full" style={{ width: u(6), height: u(6), background: brandColours.l4 }} />
              {a.reason}
            </span>
          </div>
        ))}
      </div>
      <div
        className="absolute flex items-center bg-white"
        style={{ left: u(36), top: u(336), height: u(36), padding: `0 ${u(14)}`, gap: u(8), borderRadius: u(18), boxShadow: `${hairline}, 0 ${u(2)} ${u(8)} ${ink(0.05)}`, fontSize: u(12.5), color: ink(0.7) }}
      >
        <Sym icon={Pin} size={11} color={brandColours.l3} weight={2} />
        Pinned tabs never expire
      </div>
    </Canvas>
  );
}

/* ── What was learned from Arc ── */

const arcNotes = [
  "## Sidebar data model (StorableSidebar.json)",
  "## Archive (StorableArchiveItems.json)",
  "## Command bar (ARC_CommandBar.bundle + strings + StorableCommandBarAdditionalRanking.json)",
  "## Key bindings (StorableKeyBindings.json + strings)",
];

/** The notes in the repository, open at their headings: the files Arc writes and what each one held. */
export function ArcNotesArt() {
  return (
    <Canvas {...card(460)}>
      <div className="absolute overflow-hidden bg-white" style={{ left: u(30), top: u(52), width: u(470), height: u(330), borderRadius: u(14), boxShadow: windowShadow }}>
        <div className="relative flex items-center" style={{ height: u(46), background: "#f6f6f6", borderBottom: `${u(0.5)} solid ${ink(0.1)}`, paddingLeft: u(86) }}>
          <TrafficLights top={16} left={16} />
          <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.75) }}>arc-reverse-engineering.md</span>
        </div>
        <div className="flex flex-col font-mono" style={{ padding: `${u(18)} ${u(20)}`, gap: u(9), fontSize: u(11.5), lineHeight: 1.3, whiteSpace: "nowrap" }}>
          <span style={{ fontWeight: 600, color: ink(0.85) }}># Arc reverse-engineering findings (for Cra)</span>
          {arcNotes.map((n) => (
            <span key={n} className="flex flex-col" style={{ gap: u(7), marginTop: u(6) }}>
              <span style={{ color: "#2848e0" }}>{n}</span>
              {[88, 64].map((w) => (
                <span key={w} style={{ width: u(w * 3.4), height: u(5), borderRadius: u(3), background: ink(0.08) }} />
              ))}
            </span>
          ))}
        </div>
      </div>
    </Canvas>
  );
}
