import { ArrowRight, Command, Search } from "lucide-react";
import type { JSX, ReactNode } from "react";
import type { Illustration } from "@/content/site";
import { Kbd } from "@/components/site/kbd";
import { CraWindow } from "./cra-window";
import { favorites, studioPinned, studioToday } from "./demo";
import {
  Canvas,
  Favicon,
  PageLines,
  palette,
  Sidebar,
  SpaceBackground,
  Sym,
  themes,
  TrafficLights,
  u,
  WindowFrame,
  type Row,
  type Site,
  type SpaceTheme,
} from "./primitives";

/* One illustration per numbered step, each drawn from the app's own metrics. */

const personalPinned: Row[] = [
  { kind: "tab", title: "Discover Weekly", site: "spotify", selected: true },
  { kind: "tab", title: "Trip to Lisbon", site: "notion" },
  { kind: "folder", title: "Recipes" },
  { kind: "folder", title: "Taxes 2026" },
];
const personalToday: Row[] = [
  { kind: "tab", title: "Lisbon – Wikipedia", site: "wikipedia" },
  { kind: "tab", title: "Tram 28 timetable", site: "globe" },
];

const weekendPinned: Row[] = [
  { kind: "tab", title: "Camping checklist", site: "notion" },
  { kind: "tab", title: "Cabin plans", site: "figma", selected: true },
  { kind: "folder", title: "Trails" },
];
const weekendToday: Row[] = [
  { kind: "tab", title: "Tent reviews", site: "globe" },
  { kind: "tab", title: "Hacker News", site: "hackernews" },
];

/** A window cropped to its sidebar, as each space looks when you land on it. */
function SidebarPanel({ theme, pinned, today, x, y, z }: { theme: SpaceTheme; pinned: Row[]; today: Row[]; x: number; y: number; z: number }) {
  const p = palette(theme);
  return (
    <WindowFrame style={{ left: u(x), top: u(y), width: u(268), height: u(560), right: "auto", bottom: "auto", zIndex: z }}>
      <SpaceBackground p={p}>
        <Sidebar theme={theme} width={268} favorites={favorites} pinned={pinned} today={today} active={[themes.studio, themes.personal, themes.weekend, themes.reading].indexOf(theme)} />
        <TrafficLights />
      </SpaceBackground>
    </WindowFrame>
  );
}

function SpacesIllustration() {
  return (
    <div className="relative">
      <Canvas width={840} height={640}>
        <SidebarPanel theme={themes.studio} pinned={studioPinned} today={studioToday.slice(1)} x={0} y={56} z={1} />
        <SidebarPanel theme={themes.personal} pinned={personalPinned} today={personalToday} x={286} y={16} z={2} />
        <SidebarPanel theme={themes.weekend} pinned={weekendPinned} today={weekendToday} x={572} y={56} z={1} />
      </Canvas>
      <div className="absolute -right-2 -bottom-3 flex items-center gap-1 rounded-full border bg-card px-3 py-1.5 text-xs font-medium shadow-lg sm:-right-4">
        <Kbd>⌃</Kbd>
        <Kbd>1–9</Kbd>
        <span className="ml-1 text-muted-foreground">switch space</span>
      </div>
    </div>
  );
}

/* ── Command bar (CommandBarView: 766 pt panel, 60 pt field, 50 pt rows) ── */

type Suggestion = {
  title: string;
  detail?: string;
  site?: Site;
  symbol?: typeof Search;
  tab?: boolean;
  trailing?: string;
};

const suggestions: Suggestion[] = [
  { title: "Linear", site: "linear", tab: true },
  { title: "lin", detail: " — google.com/search?q=lin", symbol: Search },
  { title: "Cra on Linear", site: "linear", tab: true },
  { title: "Linear – Plan and build products", detail: " — linear.app", site: "linear" },
  { title: "Copy URL", symbol: Command, trailing: "⇧⌘C" },
];

/** The command bar, centred in its window; `at` pins its top-left corner instead (in points). */
export function CommandBar({ highlight, at }: { highlight: string; at?: { left: number; top: number } }) {
  const rows = suggestions.length;
  const height = 60 + rows * 50 + (rows - 1) * 2 + 20;
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        width: u(766),
        height: u(height),
        left: at ? u(at.left) : `calc(50% - ${u(383)})`,
        top: at ? u(at.top) : `calc(50% - ${u(height / 2 + 40)})`,
        borderRadius: u(14),
        background: "rgb(255 255 255 / 0.86)",
        backdropFilter: "blur(30px) saturate(1.6)",
        boxShadow: `inset 0 0 0 ${u(1)} rgb(0 0 0 / 0.08), 0 ${u(22)} ${u(70)} rgb(0 0 0 / 0.28), 0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.08)`,
        color: "rgb(0 0 0 / 0.85)",
      }}
    >
      <div className="flex items-center" style={{ height: u(60), padding: `0 ${u(22)}`, gap: u(14) }}>
        <span className="flex items-center justify-center" style={{ width: u(22), height: u(22) }}>
          <Favicon site="linear" size={20} />
        </span>
        <span style={{ fontSize: u(20) }}>
          lin
          <span style={{ background: "rgb(179 215 255)" }}>ear.app</span>
        </span>
      </div>
      <div style={{ height: u(1), margin: `0 ${u(16)}`, background: "rgb(0 0 0 / 0.08)" }} />
      <div className="flex flex-col" style={{ padding: u(10), gap: u(2) }}>
        {suggestions.map((s, i) => (
          <div
            key={s.title}
            className="flex items-center"
            style={{ height: u(50), padding: `0 ${u(14)}`, gap: u(14), borderRadius: u(10), background: i === 0 ? highlight : undefined }}
          >
            <span className="flex shrink-0 items-center justify-center" style={{ width: u(26), height: u(26) }}>
              {s.site ? (
                <span className="flex" style={{ padding: u(4), borderRadius: u(6), background: "rgb(0 0 0 / 0.06)" }}>
                  <Favicon site={s.site} size={18} />
                </span>
              ) : s.symbol ? (
                <Sym icon={s.symbol} size={15} weight={2} color="rgb(0 0 0 / 0.5)" />
              ) : null}
            </span>
            <span className="min-w-0 truncate" style={{ fontSize: u(15) }}>
              <span style={{ fontWeight: 600 }}>{s.title}</span>
              {s.detail ? <span style={{ color: "rgb(0 0 0 / 0.5)" }}>{s.detail}</span> : null}
            </span>
            <span className="ml-auto flex shrink-0 items-center" style={{ gap: u(14) }}>
              {s.tab ? (
                <>
                  <span style={{ fontSize: u(14), fontWeight: 500, color: "rgb(0 0 0 / 0.5)" }}>Switch to Tab</span>
                  <span className="flex items-center justify-center" style={{ width: u(22), height: u(22), borderRadius: u(6), background: "rgb(0 0 0 / 0.1)" }}>
                    <Sym icon={ArrowRight} size={12} weight={2.6} color="rgb(0 0 0 / 0.7)" />
                  </span>
                </>
              ) : s.trailing ? (
                <span style={{ fontSize: u(13), fontWeight: 500, color: "rgb(0 0 0 / 0.5)" }}>{s.trailing}</span>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArticlePage() {
  return (
    <div className="absolute inset-0 bg-white" style={{ padding: `${u(48)} ${u(72)}` }}>
      <PageLines lines={[42, 100, 96, 88, 64]} />
      <div className="grid grid-cols-3" style={{ gap: u(16), marginTop: u(32), height: u(180) }}>
        <span style={{ borderRadius: u(8), background: "rgb(0 0 0 / 0.05)" }} />
        <span style={{ borderRadius: u(8), background: "rgb(0 0 0 / 0.05)" }} />
        <span style={{ borderRadius: u(8), background: "rgb(0 0 0 / 0.05)" }} />
      </div>
      <PageLines lines={[100, 92, 97, 58]} className="mt-[4%]" />
    </div>
  );
}

function CommandBarIllustration() {
  return (
    <CraWindow
      theme={themes.studio}
      pinned={studioPinned.map((r) => (r.kind === "tab" ? { ...r, selected: false } : r))}
      today={studioToday}
      selectedFavorite={favorites.indexOf("wikipedia")}
      toolbar={{ host: "en.wikipedia.org", path: "/wiki/Main_Page" }}
      page={<ArticlePage />}
      overlay={<CommandBar highlight={palette(themes.studio).commandHighlight} />}
    />
  );
}

/* ── Library window (ArchiveView), as macOS draws it in dark mode ── */

type Archived = { title: string; url: string; site: Site; auto?: boolean; time: string };

const archive: { day: string; items: Archived[] }[] = [
  {
    day: "Today",
    items: [
      { title: "Figma – Launch v2", url: "figma.com/design/launch-v2", site: "figma", time: "15.20" },
      { title: "Colors – Tailwind CSS", url: "tailwindcss.com/docs/colors", site: "globe", auto: true, time: "09.02" },
    ],
  },
  {
    day: "Yesterday",
    items: [
      { title: "CRA-112 Little Window sizing", url: "linear.app/cra/issue/CRA-112", site: "linear", time: "22.41" },
      { title: "Flight options to Lisbon", url: "google.com/travel/flights", site: "globe", auto: true, time: "18.05" },
      { title: "Rijksmuseum", url: "rijksmuseum.nl/en", site: "globe", time: "13.30" },
    ],
  },
];

const ink = "rgb(255 255 255 / 0.85)";
const secondary = "rgb(255 255 255 / 0.55)";
const tertiary = "rgb(255 255 255 / 0.3)";
const hairline = "rgb(255 255 255 / 0.1)";

function LibraryWindow({ children }: { children: ReactNode }) {
  return (
    <WindowFrame style={{ background: "#2f2c2a", color: ink }}>
      <TrafficLights top={9} left={9} />
      <div className="flex items-center" style={{ height: u(32), paddingLeft: u(84), fontSize: u(13), fontWeight: 600, color: secondary }}>
        Library
      </div>
      {children}
    </WindowFrame>
  );
}

function ArchiveIllustration() {
  const count = archive.reduce((n, d) => n + d.items.length, 0);
  return (
    <Canvas width={720} height={480}>
      <LibraryWindow>
        <div className="flex items-center" style={{ height: u(48), padding: `0 ${u(14)}`, gap: u(8), fontSize: u(13) }}>
          <Sym icon={Search} size={13} weight={2} color={secondary} />
          <span style={{ color: tertiary }}>Search archived tabs</span>
          <span className="ml-auto" style={{ fontSize: u(12), color: secondary }}>
            {count} tabs
          </span>
          <span style={{ padding: `${u(4)} ${u(12)}`, borderRadius: u(7), background: "rgb(255 255 255 / 0.12)", boxShadow: `0 ${u(0.5)} 0 rgb(255 255 255 / 0.1) inset` }}>
            Clear Archive
          </span>
        </div>
        <div style={{ height: u(1), background: "rgb(0 0 0 / 0.5)" }} />
        <div style={{ padding: `${u(6)} ${u(16)}` }}>
          {archive.map((group) => (
            <section key={group.day} style={{ marginBottom: u(22) }}>
              <h4 style={{ fontSize: u(11), fontWeight: 700, color: secondary, padding: `${u(8)} 0 ${u(6)}`, borderBottom: `${u(1)} solid ${hairline}` }}>{group.day}</h4>
              <div style={{ paddingTop: u(10) }}>
                {group.items.map((a, i) => (
                  <div
                    key={a.title}
                    className="flex items-center"
                    style={{ height: u(48), gap: u(10), padding: `0 ${u(4)}`, borderTop: i ? `${u(1)} solid ${hairline}` : undefined }}
                  >
                    <Favicon site={a.site} p={palette(themes.personal)} />
                    <span className="flex min-w-0 flex-col" style={{ gap: u(1) }}>
                      <span className="truncate" style={{ fontSize: u(13) }}>
                        {a.title}
                      </span>
                      <span className="truncate" style={{ fontSize: u(11), color: secondary }}>
                        {a.url}
                      </span>
                    </span>
                    <span className="ml-auto flex shrink-0 items-center" style={{ gap: u(10), fontSize: u(11) }}>
                      <span style={{ color: secondary }}>🎨 Studio</span>
                      {a.auto ? <span style={{ fontSize: u(10), color: tertiary }}>auto</span> : null}
                      <span style={{ color: tertiary, minWidth: u(30), textAlign: "right" }}>{a.time}</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </LibraryWindow>
    </Canvas>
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
