import { ArrowLeft, ArrowRight, CircleArrowDown, Command, Copy, Images, Paintbrush, Search, Signature } from "lucide-react";
import type { JSX } from "react";
import type { Illustration } from "@/content/site";
import { Kbd } from "@/components/site/kbd";
import { CraWindow } from "./cra-window";
import { favorites, personalFavorites, studioPinned, studioToday, weekendFavorites } from "./demo";
import {
  Canvas,
  ContentCard,
  Favicon,
  PageLines,
  palette,
  Sidebar,
  SpaceBackground,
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
function SidebarPanel({ theme, favorites, pinned, today, x, y, z }: { theme: SpaceTheme; favorites: Site[]; pinned: Row[]; today: Row[]; x: number; y: number; z: number }) {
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
        <SidebarPanel theme={themes.studio} favorites={favorites} pinned={studioPinned} today={studioToday.slice(1)} x={0} y={56} z={1} />
        <SidebarPanel theme={themes.personal} favorites={personalFavorites} pinned={personalPinned} today={personalToday} x={286} y={16} z={2} />
        <SidebarPanel theme={themes.weekend} favorites={weekendFavorites} pinned={weekendPinned} today={weekendToday} x={572} y={56} z={1} />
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

/* ── The Library in the sidebar (LibraryView), open on Archived Tabs ── */

type Archived = { title: string; url: string; site: Site };

const archive: { day: string; items: Archived[] }[] = [
  {
    day: "Today",
    items: [
      { title: "Figma – Launch v2", url: "figma.com/design/launch-v2", site: "figma" },
      { title: "Colors – Tailwind CSS", url: "tailwindcss.com/docs/colors", site: "globe" },
    ],
  },
  {
    day: "Yesterday",
    items: [
      { title: "CRA-112 Little Window sizing", url: "linear.app/cra/issue/CRA-112", site: "linear" },
      { title: "Flight options to Lisbon", url: "google.com/travel/flights", site: "globe" },
      { title: "Rijksmuseum", url: "rijksmuseum.nl/en", site: "globe" },
      { title: "Hacker News", url: "news.ycombinator.com", site: "hackernews" },
    ],
  },
  {
    day: "9 Nov 2026",
    items: [
      { title: "Explore – Are.na", url: "are.na/explore", site: "arena" },
      { title: "Notion Templates", url: "notion.com/templates", site: "notion" },
    ],
  },
];

/** The window this step shows: Arc's Library rail needs 580 pt for its six pages. */
const libraryWindow = { width: 1120, height: 700 };
/** LibraryWidth.standard: the Library is 417 pt whatever the tab sidebar's width. */
const librarySidebar = 417;
/** LibraryWidth.rail: the rail, its last point a hairline. */
const libraryRail = 113;

/** SF Symbol archivebox.fill in the space's dark accent (folderTint), the handle cut out. */
function ArchiveBoxGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 22" style={{ width: u(20), height: u(18) }} aria-hidden>
      <rect x="1" y="1.5" width="22" height="5.5" rx="1.6" fill={color} />
      <path fillRule="evenodd" d="M2.6 8.6h18.8v9.4a3 3 0 0 1-3 3H5.6a3 3 0 0 1-3-3zM9.6 11.2a1 1 0 0 0 0 2h4.8a1 1 0 0 0 0-2z" fill={color} />
    </svg>
  );
}

/** SF Symbol line.3.horizontal.decrease.circle: Arc's Filter glyph. */
function FilterGlyph() {
  return (
    <svg viewBox="0 0 16 16" style={{ width: u(15), height: u(15) }} fill="none" stroke="rgb(0 0 0 / 0.7)" strokeWidth={1.3} strokeLinecap="round" aria-hidden>
      <circle cx="8" cy="8" r="6.9" />
      <path d="M4.6 5.9h6.8M5.8 8.2h4.4M7 10.5h2" />
    </svg>
  );
}

/** LibraryPage, in the rail's order. */
const libraryPages: { label: string; icon?: typeof Search }[] = [
  { label: "Media", icon: Images },
  { label: "Downloads", icon: CircleArrowDown },
  { label: "Easels", icon: Signature },
  { label: "Spaces", icon: Copy },
  { label: "Boosts", icon: Paintbrush },
  { label: "Archived Tabs" },
];

function RailButton({ label, selected, children }: { label: string; selected?: boolean; children: JSX.Element }) {
  return (
    <div
      className="flex shrink-0 flex-col items-center"
      style={{ width: u(97), height: u(80), borderRadius: u(12), background: selected ? "rgb(0 0 0 / 0.07)" : undefined }}
    >
      <span className="flex items-center justify-center" style={{ height: u(20), marginTop: u(21) }}>
        {children}
      </span>
      <span style={{ marginTop: u(9), fontSize: u(12), fontWeight: 600, color: `rgb(0 0 0 / ${selected ? 0.82 : 0.6})` }}>{label}</span>
    </div>
  );
}

function LibrarySidebar({ p }: { p: Palette }) {
  return (
    <div className="absolute inset-y-0 left-0 flex" style={{ width: u(librarySidebar) }}>
      <div
        className="relative flex shrink-0 flex-col"
        style={{ width: u(libraryRail - 1), background: "linear-gradient(90deg, rgb(0 0 0 / 0.02), rgb(0 0 0 / 0.045))", boxShadow: `${u(1)} 0 0 rgb(0 0 0 / 0.09)` }}
      >
        {/* LibraryRailView.layout: the buttons 100 pt apart from max(title area, half the room left). */}
        <div className="flex flex-col items-center" style={{ gap: u(20), paddingTop: u(Math.max(44, (libraryWindow.height - 6 * 80 - 5 * 20 - 40) / 2)) }}>
          {libraryPages.map((page) => (
            <RailButton key={page.label} label={page.label} selected={!page.icon}>
              {page.icon ? <Sym icon={page.icon} size={17} weight={1.7} color="rgb(0 0 0 / 0.6)" /> : <ArchiveBoxGlyph color={p.folderTint} />}
            </RailButton>
          ))}
        </div>
        <span className="absolute flex items-center justify-center" style={{ width: u(32), height: u(32), left: u(8), bottom: u(8) }}>
          <Sym icon={ArrowLeft} size={15} weight={1.6} color="rgb(0 0 0 / 0.26)" />
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center" style={{ padding: `${u(10)} ${u(8)} 0 ${u(7)}`, gap: u(7) }}>
          <span className="flex min-w-0 flex-1 items-center" style={{ height: u(36), padding: `0 ${u(12)}`, gap: u(10), borderRadius: u(12), background: "rgb(0 0 0 / 0.08)" }}>
            <Sym icon={Search} size={13} weight={2} color="rgb(0 0 0 / 0.5)" />
            <span className="truncate" style={{ fontSize: u(14), color: "rgb(0 0 0 / 0.3)" }}>
              Search Archive…
            </span>
          </span>
          <span className="flex shrink-0 items-center" style={{ width: u(73), height: u(36), paddingLeft: u(10), gap: u(6), borderRadius: u(12), background: "rgb(0 0 0 / 0.05)" }}>
            <FilterGlyph />
            <span style={{ fontSize: u(14), fontWeight: 500, color: "rgb(0 0 0 / 0.7)" }}>Filter</span>
          </span>
        </div>
        {archive.map((group) => (
          <section key={group.day}>
            <h4 style={{ padding: `${u(18)} 0 ${u(6)} ${u(11)}`, fontSize: u(13), fontWeight: 600, color: "rgb(0 0 0 / 0.6)" }}>{group.day}</h4>
            {group.items.map((a) => (
              <div key={a.title} style={{ padding: `${u(2)} ${u(4)}` }}>
                <div className="flex items-center" style={{ height: u(52), padding: `0 ${u(8)} 0 ${u(9)}`, gap: u(10), borderRadius: u(10) }}>
                  <span className="flex shrink-0 items-center justify-center" style={{ width: u(24), height: u(24), borderRadius: u(6), background: "rgb(0 0 0 / 0.04)" }}>
                    <Favicon site={a.site} />
                  </span>
                  <span className="flex min-w-0 flex-col" style={{ gap: u(1) }}>
                    <span className="truncate" style={{ fontSize: u(14), color: "rgb(0 0 0 / 0.82)" }}>
                      {a.title}
                    </span>
                    <span className="truncate" style={{ fontSize: u(12), color: "rgb(0 0 0 / 0.55)" }}>
                      {a.url}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function ArchiveIllustration() {
  const p = palette(themes.studio);
  return (
    <Canvas width={libraryWindow.width} height={libraryWindow.height}>
      <WindowFrame>
        <SpaceBackground p={p}>
          <LibrarySidebar p={p} />
          <ContentCard left={librarySidebar} toolbar={<Toolbar host="rijksmuseum.nl" path="/en" />}>
            <ArticlePage />
          </ContentCard>
          <TrafficLights />
        </SpaceBackground>
      </WindowFrame>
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
