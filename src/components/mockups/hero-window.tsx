import { Archive, KeyRound, Layers, Pin, Puzzle, Star } from "lucide-react";
import { hero } from "@/content/site";
import { CraWindow } from "./cra-window";
import { studioPinned, studioToday } from "./demo";
import { Favicon, Sym, themes, TrafficLights, u, WindowFrame, type Row } from "./primitives";

/* Import progress, finished (ImportFlowViews ProgressStep / CategoryTile), with Dia's dark colours. */
const imported = [
  { title: "Spaces", detail: "4 spaces", icon: Layers },
  { title: "Tabs & Folders", detail: "62 new tabs", icon: Pin },
  { title: "Favorites", detail: "8 favorites", icon: Star },
  { title: "Archive", detail: "214 tabs", icon: Archive },
  { title: "Passwords", detail: "41 passwords", icon: KeyRound },
  { title: "Extensions", detail: "5 extensions", icon: Puzzle },
];

function Done() {
  return (
    <svg viewBox="0 0 18 18" style={{ width: u(18), height: u(18) }} aria-hidden>
      <circle cx="9" cy="9" r="9" fill="rgb(255 255 255 / 0.9)" />
      <path d="M5.4 9.2l2.4 2.4 4.8-5" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The left column of Cra's import window after an Arc import, as the app draws it. */
export function ImportedFromArc() {
  return (
    <WindowFrame style={{ background: "#000", borderRadius: `${u(16)} ${u(16)} 0 0`, boxShadow: `0 0 0 ${u(0.5)} rgb(255 255 255 / 0.18), 0 ${u(30)} ${u(80)} rgb(0 0 40 / 0.55)` }}>
      <TrafficLights gray top={14} left={14} />
      <div style={{ padding: `${u(56)} ${u(32)} 0` }}>
        <p style={{ fontFamily: 'ui-serif, "New York", Georgia, serif', fontSize: u(29), letterSpacing: u(-0.6), color: "rgb(255 255 255 / 0.85)", lineHeight: u(36) }}>
          Imported from Arc
        </p>
        <p style={{ marginTop: u(12), fontSize: u(15), color: "rgb(255 255 255 / 0.55)" }}>Everything is in place.</p>
        <div className="grid grid-cols-2" style={{ marginTop: u(40), gap: u(10), width: u(440) }}>
          {imported.map((c) => (
            <div key={c.title} className="flex items-center" style={{ height: u(64), padding: `0 ${u(14)}`, gap: u(12), borderRadius: u(16), boxShadow: `inset 0 0 0 ${u(1)} rgb(255 255 255 / 0.1)` }}>
              <span className="flex justify-center" style={{ width: u(22) }}>
                <Sym icon={c.icon} size={14} weight={2} color="rgb(255 255 255 / 0.55)" fill="rgb(255 255 255 / 0.55)" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col" style={{ gap: u(1) }}>
                <span style={{ fontSize: u(14), fontWeight: 500, color: "rgb(255 255 255 / 0.85)" }}>{c.title}</span>
                <span style={{ fontSize: u(12), color: "rgb(255 255 255 / 0.4)" }}>{c.detail}</span>
              </span>
              <Done />
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

/**
 * crabrowser.app as the page in the window: the post Cra started from, quoted
 * with its source, Cra's answer, and Cra's own import window finishing an Arc import.
 */
function SitePage() {
  const { story } = hero;
  return (
    <div
      className="bg-grain absolute inset-0 overflow-hidden bg-hero font-sans text-white"
      style={{ backgroundImage: "radial-gradient(120% 70% at 50% 0%, rgb(255 255 255 / 0.14), transparent 60%), radial-gradient(90% 60% at 50% 110%, rgb(10 20 120 / 0.55), transparent 70%)" }}
    >
      <div className="absolute inset-x-0 flex justify-center" style={{ top: u(52) }}>
        <span
          className="flex items-center whitespace-nowrap"
          style={{ height: u(32), padding: `0 ${u(14)} 0 ${u(10)}`, gap: u(8), borderRadius: u(16), fontSize: u(13), background: "rgb(0 0 0 / 0.18)", boxShadow: `inset 0 0 0 ${u(1)} rgb(255 255 255 / 0.14)` }}
        >
          <Favicon site="x" size={16} />
          <span style={{ color: "rgb(255 255 255 / 0.92)" }}>“{story.quote}”</span>
          <span style={{ color: "rgb(255 255 255 / 0.55)" }}>
            {story.source}, {story.date}
          </span>
        </span>
      </div>
      <p className="absolute left-1/2 -translate-x-1/2 text-center font-medium" style={{ top: u(112), width: u(760), fontSize: u(54), lineHeight: 1.02, letterSpacing: "-0.045em" }}>
        {/* One sentence per line. */}
        {story.title.split(/(?<=\.) /).map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <p className="absolute left-1/2 -translate-x-1/2 text-center text-pretty" style={{ top: u(242), width: u(540), fontSize: u(16), lineHeight: 1.5, color: "rgb(255 255 255 / 0.72)" }}>
        {story.body}
      </p>
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: u(370), width: u(504), bottom: 0 }}>
        <ImportedFromArc />
      </div>
    </div>
  );
}

/** The post itself, open as a Today tab next to the split. */
const today: Row[] = [{ kind: "tab", title: hero.story.tabTitle, site: "x" }, ...studioToday.slice(0, 2)];

/**
 * The hero "screenshot": Cra's Studio space with crabrowser.app open. The
 * site declares theme-color #2f55f0, so Cra paints the toolbar in it.
 */
export function HeroWindow({ className }: { className?: string }) {
  return (
    <CraWindow
      className={className}
      theme={themes.studio}
      pinned={studioPinned}
      today={today}
      toolbar={{ host: "crabrowser.app", themeColor: "#2f55f0", canGoBack: false }}
      page={<SitePage />}
    />
  );
}
