import type { CSSProperties, ReactNode } from "react";
import {
  AlertTriangle,
  Ban,
  Check,
  FileText,
  Folder,
  KeyRound,
  Lock,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { Canvas, Favicon, palette, SpaceBackground, Sym, themes, TrafficLights, u, WindowFrame, type Site } from "./primitives";

/*
 * Pictures for /privacy and /security, sized like guide-art's cards so they sit in an
 * ArtCard. Each one draws only what the copy next to it says: what stays on the Mac and
 * what goes where, the data folder, the daily count, Settings ▸ Privacy, the blocker, the
 * Keychain prompt, the engine's update path, signing, site isolation, the sandbox, Safe
 * Browsing's warning, the Keychain item and profiles.
 */

const card = (width: number) => ({ width, height: Math.round((width * 300) / 335) });

const ink = (a: number) => `rgb(0 0 0 / ${a})`;
const hairline = `0 0 0 ${u(0.5)} ${ink(0.14)}`;
const lift = `0 0 0 ${u(0.5)} ${ink(0.12)}, 0 ${u(2)} ${u(8)} ${ink(0.05)}`;
const green = "#2f9e5b";
const red = "#d93a2b";
const blue = "#2848e0";

/** A white rounded panel, the base of most pictures here. */
function Panel({ style, children, className }: { style?: CSSProperties; children?: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ position: "absolute", background: "#fff", borderRadius: u(14), boxShadow: lift, ...style }}>
      {children}
    </div>
  );
}

function CraIcon({ size }: { size: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- Cra's app icon
  return <img loading="lazy" alt="" src="/download/cra-icon.png" style={{ width: u(size), height: u(size) }} />;
}

/** A small round tick or cross. */
function Mark({ ok, size = 16 }: { ok: boolean; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{ width: u(size), height: u(size), background: ok ? "rgb(47 158 91 / 0.14)" : "rgb(217 58 43 / 0.12)", color: ok ? green : red }}
    >
      <Sym icon={ok ? Check : X} size={size * 0.55} weight={2.6} />
    </span>
  );
}

/* ── /privacy ── */

/** The short version as a map: what Cra keeps on the Mac, and the few places anything goes. */
export function StaysLeavesArt() {
  const stays = ["Spaces, tabs and archive", "Settings and shortcuts", "History and cookies", "Saved passwords", "The ad and tracker list"];
  const leaves: { to: string; what: string }[] = [
    { to: "The sites you visit", what: "Web pages" },
    { to: "Your search engine", what: "Searches, suggestions" },
    { to: "GitHub", what: "Updates" },
    { to: "Google", what: "Safe Browsing, engine parts" },
    { to: "crabrowser.app", what: "A daily random ID" },
  ];
  const W = 560;
  const H = card(W).height;
  const panel = { left: 26, top: 50, width: 246 };
  const pill = { left: 318, width: 216, height: 58, gap: 18 };
  const firstTop = (H - (leaves.length * pill.height + (leaves.length - 1) * pill.gap)) / 2;
  const from = { x: panel.left + panel.width, y: H / 2 };
  return (
    <Canvas {...card(W)}>
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {leaves.map((_, i) => {
          const y = firstTop + i * (pill.height + pill.gap) + pill.height / 2;
          return (
            <path
              key={i}
              d={`M ${from.x} ${from.y} C ${from.x + 30} ${from.y}, ${pill.left - 30} ${y}, ${pill.left} ${y}`}
              fill="none"
              stroke={ink(0.22)}
              strokeWidth={1.2}
              strokeDasharray="3 4"
            />
          );
        })}
      </svg>
      <Panel style={{ left: u(panel.left), top: u(panel.top), bottom: u(panel.top), width: u(panel.width), padding: u(18) }}>
        <div className="flex items-center" style={{ gap: u(10) }}>
          <CraIcon size={34} />
          <div className="flex flex-col" style={{ gap: u(2) }}>
            <span style={{ fontSize: u(14), fontWeight: 600, color: ink(0.85) }}>On your Mac</span>
            <span style={{ fontSize: u(11.5), color: ink(0.45) }}>Stays here</span>
          </div>
        </div>
        <div className="flex flex-col" style={{ marginTop: u(18), gap: u(9) }}>
          {stays.map((s) => (
            <span
              key={s}
              className="flex items-center"
              style={{ gap: u(9), height: u(56), padding: `0 ${u(12)}`, borderRadius: u(10), background: "#f4f4f2", fontSize: u(13), color: ink(0.75) }}
            >
              <Sym icon={Lock} size={11} color={ink(0.4)} weight={2} />
              {s}
            </span>
          ))}
        </div>
      </Panel>
      <p className="absolute" style={{ left: u(pill.left), top: u(firstTop - 26), fontSize: u(11), letterSpacing: "0.06em", textTransform: "uppercase", color: ink(0.4) }}>
        Leaves, where it has to
      </p>
      {leaves.map((l, i) => (
        <Panel
          key={l.to}
          className="flex flex-col justify-center"
          style={{
            left: u(pill.left),
            top: u(firstTop + i * (pill.height + pill.gap)),
            width: u(pill.width),
            height: u(pill.height),
            padding: `0 ${u(14)}`,
            borderRadius: u(12),
            gap: u(3),
          }}
        >
          <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.82) }}>{l.to}</span>
          <span style={{ fontSize: u(11.5), color: ink(0.48) }}>{l.what}</span>
        </Panel>
      ))}
    </Canvas>
  );
}

/** Finder open on ~/Library/Application Support/Cra, running off the card's right edge. */
export function DataFolderArt() {
  const rows: { name: string; kind: string; folder?: boolean }[] = [
    { name: "Chromium", kind: "Folder", folder: true },
    { name: "chromium.log", kind: "Log File" },
    { name: "favicons", kind: "Folder", folder: true },
    { name: "keybindings.json", kind: "JSON" },
    { name: "settings.json", kind: "JSON" },
    { name: "sidebar.json", kind: "JSON" },
    { name: "windows.json", kind: "JSON" },
  ];
  const row = 34;
  return (
    <Canvas {...card(560)}>
      <div className="absolute overflow-hidden bg-white" style={{ left: u(36), top: u(78), width: u(600), height: u(346), borderRadius: u(14), boxShadow: `${hairline}, 0 ${u(18)} ${u(50)} ${ink(0.14)}` }}>
        <div className="relative flex items-center" style={{ height: u(46), background: "#f6f6f6", borderBottom: `${u(0.5)} solid ${ink(0.1)}`, paddingLeft: u(86) }}>
          <TrafficLights top={16} left={16} />
          <span className="flex items-center" style={{ gap: u(7), fontSize: u(14), fontWeight: 600, color: ink(0.8) }}>
            <Sym icon={Folder} size={13} color="#4a9ff5" fill="#7dbcf8" weight={1.4} />
            Cra
          </span>
        </div>
        <div className="flex" style={{ height: u(28), alignItems: "center", padding: `0 ${u(18)}`, fontSize: u(11.5), color: ink(0.45), borderBottom: `${u(0.5)} solid ${ink(0.08)}` }}>
          <span style={{ width: u(300) }}>Name</span>
          <span>Kind</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.name} className="flex items-center" style={{ height: u(row), padding: `0 ${u(18)}`, background: i % 2 ? "#f4f5f5" : "#fff", fontSize: u(13), color: ink(0.82) }}>
            <span className="flex items-center" style={{ width: u(300), gap: u(9) }}>
              {r.folder ? <Sym icon={Folder} size={14} color="#4a9ff5" fill="#7dbcf8" weight={1.3} /> : <Sym icon={FileText} size={14} color={ink(0.4)} weight={1.4} />}
              {r.name}
            </span>
            <span style={{ color: ink(0.45) }}>{r.kind}</span>
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-center" style={{ height: u(30), gap: u(6), padding: `0 ${u(16)}`, background: "#f6f6f6", borderTop: `${u(0.5)} solid ${ink(0.1)}`, fontSize: u(11.5), color: ink(0.5) }}>
          {["Library", "Application Support", "Cra"].map((p, i) => (
            <span key={p} className="flex items-center" style={{ gap: u(6) }}>
              {i ? <span style={{ color: ink(0.3) }}>›</span> : null}
              <Sym icon={Folder} size={10} color="#4a9ff5" fill="#7dbcf8" weight={1.3} />
              {p}
            </span>
          ))}
        </div>
      </div>
    </Canvas>
  );
}

/** What the daily count carries: three fields, to crabrowser.app, and nothing else. */
export function DailyCountArt() {
  const fields = [
    { key: "id", value: "6f1c9a2e-…-d84b", note: "Random, made on this Mac" },
    { key: "version", value: "0.1.44", note: "The Cra version" },
    { key: "chip", value: "Apple silicon", note: "Or Intel" },
  ];
  return (
    <Canvas {...card(460)}>
      <Panel style={{ left: u(40), right: u(40), top: u(42), padding: `${u(16)} ${u(18)}` }}>
        <p className="flex items-center justify-between" style={{ fontSize: u(11), letterSpacing: "0.06em", textTransform: "uppercase", color: ink(0.4) }}>
          <span>Once a day</span>
          <span>3 fields</span>
        </p>
        <div className="flex flex-col" style={{ marginTop: u(12), gap: u(6) }}>
          {fields.map((f) => (
            <div key={f.key} className="flex items-center" style={{ gap: u(10), padding: `${u(9)} ${u(12)}`, borderRadius: u(9), background: "#f4f4f2" }}>
              <span className="font-mono" style={{ width: u(62), fontSize: u(12), color: ink(0.45) }}>
                {f.key}
              </span>
              <span className="flex flex-col" style={{ gap: u(2) }}>
                <span className="font-mono" style={{ fontSize: u(13), color: ink(0.85) }}>
                  {f.value}
                </span>
                <span style={{ fontSize: u(11), color: ink(0.45) }}>{f.note}</span>
              </span>
            </div>
          ))}
        </div>
      </Panel>
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: u(286), gap: u(10) }}>
        <span style={{ width: u(1.5), height: u(28), background: `repeating-linear-gradient(${ink(0.3)} 0 ${u(3)}, transparent ${u(3)} ${u(7)})` }} />
        <span className="flex items-center bg-white" style={{ gap: u(9), height: u(38), padding: `0 ${u(16)}`, borderRadius: u(19), boxShadow: lift, fontSize: u(14), color: ink(0.8) }}>
          <span className="flex [&>svg]:size-full" style={{ width: u(18), height: u(18) }}>
            <LogoMark />
          </span>
          crabrowser.app
        </span>
        <span style={{ fontSize: u(11.5), color: ink(0.45) }}>Kept without your IP address</span>
      </div>
    </Canvas>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className="relative shrink-0 rounded-full" style={{ width: u(32), height: u(19), background: on ? blue : ink(0.12) }}>
      <span
        className="absolute rounded-full bg-white"
        style={{ top: u(1.5), left: on ? u(14.5) : u(1.5), width: u(16), height: u(16), boxShadow: `0 ${u(0.5)} ${u(1.5)} ${ink(0.3)}` }}
      />
    </span>
  );
}

/** Settings ▸ Privacy ▸ Data as a new copy of Cra has it: sending on (the user count), usage stats off, crash reports asked each time. */
export function SharingSettingsArt() {
  const button = { height: u(22), padding: `0 ${u(10)}`, borderRadius: u(6), background: "#fff", boxShadow: `0 0 0 ${u(0.5)} ${ink(0.18)}, 0 ${u(0.5)} ${u(1)} ${ink(0.1)}`, fontSize: u(11.5), color: ink(0.8), display: "flex", alignItems: "center" } as const;
  return (
    <Canvas {...card(460)}>
      <div className="absolute" style={{ left: u(34), right: u(34), top: u(26), height: u(360) }}>
        <WindowFrame style={{ background: "#f4f4f3" }}>
          <TrafficLights top={16} left={16} />
          <p className="absolute inset-x-0 text-center" style={{ top: u(13), fontSize: u(13), fontWeight: 600, color: ink(0.75) }}>
            Privacy
          </p>
          <div className="absolute" style={{ left: u(20), right: u(20), top: u(52) }}>
            <p style={{ fontSize: u(12), fontWeight: 600, color: ink(0.5), marginBottom: u(8) }}>Data</p>
            <div className="bg-white" style={{ borderRadius: u(12), boxShadow: hairline }}>
              <div className="flex items-start justify-between" style={{ padding: `${u(14)} ${u(16)}`, gap: u(14) }}>
                <span className="flex flex-col" style={{ gap: u(4) }}>
                  <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.85) }}>Send anonymous data to Cra</span>
                  <span style={{ fontSize: u(11), lineHeight: 1.4, color: ink(0.5) }}>
                    A random ID once a day, to count users. Off, Cra sends nothing about itself.
                  </span>
                </span>
                <Switch on />
              </div>
              <div style={{ height: u(0.5), background: ink(0.1), margin: `0 ${u(16)}` }} />
              <div style={{ padding: `${u(14)} ${u(16)}` }}>
                <div className="flex items-start justify-between" style={{ gap: u(14) }}>
                  <span className="flex flex-col" style={{ gap: u(4) }}>
                    <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.85) }}>Share anonymous usage stats</span>
                    <span style={{ fontSize: u(11), lineHeight: 1.4, color: ink(0.5) }}>
                      Once a day: versions, the kind of Mac, rough counts and changed settings. Never the sites you visit.
                    </span>
                  </span>
                  <Switch on={false} />
                </div>
                <div className="flex" style={{ marginTop: u(10), gap: u(8) }}>
                  <span style={button}>Show What’s Sent</span>
                </div>
              </div>
              <div style={{ height: u(0.5), background: ink(0.1), margin: `0 ${u(16)}` }} />
              <div className="flex items-center justify-between" style={{ padding: `${u(14)} ${u(16)}`, gap: u(14) }}>
                <span className="flex flex-col" style={{ gap: u(4) }}>
                  <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.85) }}>Crash reports</span>
                  <span style={{ fontSize: u(11), lineHeight: 1.4, color: ink(0.5) }}>Without your name, file paths or anything that identifies this Mac.</span>
                </span>
                <span style={{ ...button, gap: u(6), whiteSpace: "nowrap" }}>
                  Ask each time <span style={{ color: ink(0.4), fontSize: u(9) }}>⌃⌄</span>
                </span>
              </div>
            </div>
          </div>
        </WindowFrame>
      </div>
    </Canvas>
  );
}

/** A page's requests as the blocker sees them: the site's own go through, known ad and tracker domains don't. */
export function BlockerArt() {
  const requests: { host: string; note: string; ok: boolean }[] = [
    { host: "news.example", note: "The page", ok: true },
    { host: "cdn.news.example", note: "The site’s own", ok: true },
    { host: "ads.adnetwork.example", note: "Ad domain", ok: false },
    { host: "pixel.tracker.example", note: "Tracker domain", ok: false },
    { host: "login.news.example", note: "The site’s own", ok: true },
  ];
  return (
    <Canvas {...card(460)}>
      <Panel style={{ left: u(36), right: u(36), top: u(58), overflow: "hidden" }}>
        <div className="flex items-center justify-between" style={{ padding: `${u(14)} ${u(16)}`, borderBottom: `${u(0.5)} solid ${ink(0.08)}` }}>
          <span className="flex items-center" style={{ gap: u(8), fontSize: u(13), fontWeight: 600, color: ink(0.85) }}>
            <Sym icon={ShieldCheck} size={14} color={green} weight={1.8} />
            Block ads and trackers
          </span>
          <Switch on />
        </div>
        <div className="flex flex-col" style={{ padding: u(10), gap: u(4) }}>
          {requests.map((r) => (
            <div key={r.host} className="flex items-center" style={{ gap: u(10), padding: `${u(8)} ${u(8)}`, borderRadius: u(8), background: r.ok ? "transparent" : "rgb(217 58 43 / 0.05)" }}>
              <Mark ok={r.ok} />
              <span className="font-mono" style={{ flex: 1, fontSize: u(12), color: r.ok ? ink(0.78) : ink(0.4), textDecoration: r.ok ? "none" : "line-through" }}>
                {r.host}
              </span>
              <span style={{ fontSize: u(11), color: ink(0.45) }}>{r.note}</span>
            </div>
          ))}
        </div>
      </Panel>
      <p className="absolute inset-x-0 text-center" style={{ bottom: u(52), fontSize: u(12), color: ink(0.5) }}>
        22,000+ known domains · checked on your Mac
      </p>
    </Canvas>
  );
}

/** The prompt macOS shows when Cra asks for another Chromium browser's key during an import. */
export function KeychainPromptArt() {
  const button = { height: u(26), padding: `0 ${u(12)}`, borderRadius: u(7), fontSize: u(12.5), display: "flex", alignItems: "center", justifyContent: "center" } as const;
  return (
    <Canvas {...card(460)}>
      <div
        className="absolute left-1/2 flex -translate-x-1/2 flex-col"
        style={{
          top: u(46),
          width: u(340),
          padding: u(20),
          borderRadius: u(14),
          background: "rgb(238 238 238 / 0.97)",
          boxShadow: `0 0 0 ${u(0.5)} ${ink(0.18)}, 0 ${u(20)} ${u(50)} ${ink(0.2)}`,
        }}
      >
        <span className="flex items-center justify-center rounded-[22%]" style={{ width: u(54), height: u(54), background: "linear-gradient(180deg,#9aa3ad,#69727c)", color: "#fff" }}>
          <Sym icon={KeyRound} size={24} color="#fff" weight={1.8} />
        </span>
        <p style={{ marginTop: u(14), fontSize: u(13), fontWeight: 700, lineHeight: 1.35, color: ink(0.85) }}>
          Cra wants to use your confidential information stored in “Chrome Safe Storage” in your keychain.
        </p>
        <p style={{ marginTop: u(8), fontSize: u(11.5), lineHeight: 1.4, color: ink(0.6) }}>To allow this, enter the “login” keychain password.</p>
        <div className="flex items-center" style={{ marginTop: u(12), gap: u(8) }}>
          <span style={{ fontSize: u(11.5), color: ink(0.6) }}>Password:</span>
          <span className="flex-1 bg-white" style={{ height: u(22), borderRadius: u(5), boxShadow: `inset 0 0 0 ${u(0.5)} ${ink(0.2)}`, padding: `0 ${u(8)}`, fontSize: u(13), letterSpacing: "0.15em", color: ink(0.7), display: "flex", alignItems: "center" }}>
            ••••••••
          </span>
        </div>
        <div className="flex justify-end" style={{ marginTop: u(16), gap: u(8) }}>
          <span style={{ ...button, background: ink(0.08), color: ink(0.85), marginRight: "auto" }}>Always Allow</span>
          <span style={{ ...button, background: ink(0.08), color: ink(0.85) }}>Deny</span>
          <span style={{ ...button, background: "#0a84ff", color: "#fff", fontWeight: 500 }}>Allow</span>
        </div>
      </div>
    </Canvas>
  );
}

/* ── /security ── */

/** The path a Chromium fix takes into Cra, as the copy tells it. */
export function EngineUpdateArt() {
  const steps = [
    { title: "Every morning, an automated check", body: "Against Chrome’s newest stable for the Mac" },
    { title: "Behind? A public issue opens", body: "On GitHub, saying so" },
    { title: "Built from Chrome’s new version", body: "For Apple silicon and Intel" },
    { title: "Signed, notarized, released", body: "Cra checks every 8 hours" },
  ];
  const step = 88;
  const row = 62;
  const top = Math.round((card(460).height - (3 * step + row)) / 2);
  return (
    <Canvas {...card(460)}>
      <span className="absolute" style={{ left: u(63), top: u(top + row / 2), width: u(1.5), height: u(step * (steps.length - 1)), background: ink(0.14) }} />
      {steps.map((s, i) => (
        <div key={s.title} className="absolute flex items-center" style={{ left: u(48), right: u(36), top: u(top + i * step), height: u(row), gap: u(16) }}>
          <span
            className="flex shrink-0 items-center justify-center rounded-full"
            style={{ width: u(32), height: u(32), background: i === steps.length - 1 ? "#000" : "#fff", color: i === steps.length - 1 ? "#fff" : ink(0.7), boxShadow: lift, fontSize: u(13), fontWeight: 600 }}
          >
            {i + 1}
          </span>
          <Panel className="flex flex-col justify-center" style={{ position: "relative", flex: 1, height: "100%", padding: `0 ${u(14)}`, borderRadius: u(12) }}>
            <p style={{ fontSize: u(13.5), fontWeight: 600, color: ink(0.85) }}>{s.title}</p>
            <p style={{ marginTop: u(3), fontSize: u(11.5), color: ink(0.5) }}>{s.body}</p>
          </Panel>
        </div>
      ))}
    </Canvas>
  );
}

/** What macOS's own tools say about the Cra in Applications. */
export function SigningArt() {
  const lines: { text: string; dim?: boolean; good?: boolean }[] = [
    { text: "$ spctl -a -vv /Applications/Cra.app", dim: true },
    { text: "/Applications/Cra.app: accepted", good: true },
    { text: "source=Notarized Developer ID", good: true },
    { text: "" },
    { text: "$ codesign -dv /Applications/Cra.app", dim: true },
    { text: "Format=app bundle with Mach-O thin (arm64)" },
    { text: "CodeDirectory v=20500 … flags=0x10000(runtime)", good: true },
  ];
  return (
    <Canvas {...card(460)}>
      <div className="absolute" style={{ left: u(30), right: u(-30), top: u(86), height: u(240) }}>
        <WindowFrame style={{ background: "#1c1d21" }}>
          <TrafficLights top={14} left={14} />
          <p className="absolute inset-x-0 text-center" style={{ top: u(12), fontSize: u(12), fontWeight: 600, color: "rgb(255 255 255 / 0.5)" }}>
            Terminal
          </p>
          <div className="absolute flex flex-col font-mono" style={{ left: u(18), right: u(18), top: u(48), gap: u(6), fontSize: u(12), lineHeight: 1.35 }}>
            {lines.map((l, i) => (
              <span key={i} style={{ minHeight: u(10), whiteSpace: "nowrap", color: l.dim ? "rgb(255 255 255 / 0.45)" : l.good ? "#7ee2a2" : "rgb(255 255 255 / 0.8)" }}>
                {l.text}
              </span>
            ))}
          </div>
        </WindowFrame>
      </div>
    </Canvas>
  );
}

/** Three sites, three processes, and what chrome://process-internals reports. */
export function IsolationArt() {
  const sites: { site: Site; host: string }[] = [
    { site: "notion", host: "notion.so" },
    { site: "figma", host: "figma.com" },
    { site: "wikipedia", host: "wikipedia.org" },
  ];
  return (
    <Canvas {...card(460)}>
      <div className="absolute flex" style={{ left: u(30), right: u(30), top: u(92), gap: u(12) }}>
        {sites.map((s, i) => (
          <div
            key={s.host}
            className="flex flex-1 flex-col items-center"
            style={{ padding: `${u(16)} ${u(8)} ${u(14)}`, borderRadius: u(14), border: `${u(1.2)} dashed ${ink(0.25)}`, gap: u(10) }}
          >
            <span style={{ fontSize: u(10.5), letterSpacing: "0.06em", textTransform: "uppercase", color: ink(0.4) }}>Process {i + 1}</span>
            <Panel className="flex flex-col items-center" style={{ position: "relative", width: "100%", padding: `${u(14)} ${u(6)}`, gap: u(8), borderRadius: u(10) }}>
              <Favicon site={s.site} size={26} />
              <span style={{ fontSize: u(11.5), color: ink(0.75) }}>{s.host}</span>
            </Panel>
            <span className="flex items-center" style={{ gap: u(5), fontSize: u(10.5), color: ink(0.45) }}>
              <Sym icon={Lock} size={9} color={ink(0.4)} weight={2} />
              Its own memory
            </span>
          </div>
        ))}
      </div>
      <Panel style={{ left: u(30), right: u(30), top: u(286), padding: `${u(12)} ${u(14)}`, borderRadius: u(12) }}>
        <p className="font-mono" style={{ fontSize: u(11.5), color: ink(0.45) }}>
          chrome://process-internals
        </p>
        <p style={{ marginTop: u(5), fontSize: u(13), color: ink(0.8) }}>
          Site Isolation mode: <b style={{ fontWeight: 600 }}>Site Per Process</b>
        </p>
      </Panel>
    </Canvas>
  );
}

/** Which of the engine's processes run inside Chromium's macOS sandbox. */
export function SandboxArt() {
  const inside = ["Web pages", "GPU", "Network", "Storage", "Audio"];
  return (
    <Canvas {...card(460)}>
      <div className="absolute" style={{ left: u(30), right: u(30), top: u(78), height: u(200), borderRadius: u(18), border: `${u(1.5)} dashed ${ink(0.3)}`, background: "rgb(255 255 255 / 0.35)" }}>
        <p className="absolute flex items-center" style={{ left: u(16), top: u(14), gap: u(7), fontSize: u(12), fontWeight: 600, color: ink(0.6) }}>
          <Sym icon={Lock} size={11} color={ink(0.55)} weight={2} />
          Chromium’s macOS sandbox
        </p>
        <div className="absolute flex flex-wrap" style={{ left: u(16), right: u(16), top: u(48), gap: u(8) }}>
          {inside.map((p) => (
            <span key={p} className="flex items-center bg-white" style={{ gap: u(7), height: u(34), padding: `0 ${u(12)}`, borderRadius: u(9), boxShadow: lift, fontSize: u(12.5), color: ink(0.8) }}>
              <Mark ok size={14} />
              {p}
            </span>
          ))}
        </div>
        <div className="absolute flex items-center" style={{ left: u(16), right: u(16), bottom: u(16), gap: u(8) }}>
          <span style={{ fontSize: u(11.5), color: ink(0.5), whiteSpace: "nowrap" }}>Out of reach:</span>
          {["Your files", "Starting programs"].map((t) => (
            <span key={t} className="flex flex-1 items-center justify-center" style={{ gap: u(7), height: u(34), borderRadius: u(9), background: "rgb(217 58 43 / 0.06)", fontSize: u(12), color: ink(0.55) }}>
              <Sym icon={Ban} size={11} color={red} weight={2} />
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute flex items-center" style={{ left: u(30), top: u(296), gap: u(10) }}>
        <span className="flex items-center" style={{ gap: u(7), height: u(34), padding: `0 ${u(12)}`, borderRadius: u(9), border: `${u(1)} dashed ${ink(0.25)}`, fontSize: u(12.5), color: ink(0.55) }}>
          Video capture
        </span>
        <span style={{ fontSize: u(11.5), color: ink(0.45) }}>Outside, as in Chrome</span>
      </div>
    </Canvas>
  );
}

/** Chrome's Safe Browsing warning, which a matching page shows instead of loading. */
export function SafeBrowsingArt() {
  return (
    <Canvas {...card(460)}>
      <div className="absolute" style={{ left: u(30), right: u(-20), top: u(48), height: u(320) }}>
        <WindowFrame style={{ background: "#fff" }}>
          <div className="relative flex items-center" style={{ height: u(40), background: "#f3f3f3", borderBottom: `${u(0.5)} solid ${ink(0.1)}`, paddingLeft: u(80), gap: u(8) }}>
            <TrafficLights top={13} left={14} />
            <span className="flex items-center" style={{ gap: u(6), height: u(24), padding: `0 ${u(10)}`, borderRadius: u(7), background: "#fff", boxShadow: hairline, fontSize: u(11.5), color: red }}>
              <Sym icon={AlertTriangle} size={10} color={red} weight={2} />
              Dangerous site
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0" style={{ top: u(40), background: "#c5221f", padding: `${u(30)} ${u(30)}`, color: "#fff" }}>
            <Sym icon={AlertTriangle} size={30} color="#fff" weight={1.6} />
            <p style={{ marginTop: u(16), fontSize: u(21), fontWeight: 500 }}>Dangerous site</p>
            <p style={{ marginTop: u(10), maxWidth: u(330), fontSize: u(12), lineHeight: 1.45, color: "rgb(255 255 255 / 0.85)" }}>
              Attackers on the site you tried to visit might trick you into installing software or revealing things like your passwords.
            </p>
            <span className="inline-flex" style={{ marginTop: u(20), height: u(30), padding: `0 ${u(14)}`, alignItems: "center", borderRadius: u(15), background: "#fff", color: "#c5221f", fontSize: u(12), fontWeight: 600 }}>
              Back to safety
            </span>
          </div>
        </WindowFrame>
      </div>
    </Canvas>
  );
}

/** Keychain Access showing Cra's own encryption key. */
export function KeychainItemArt() {
  const rows = [
    { name: "Cra Safe Storage", kind: "application password", on: true },
    { name: "", kind: "", on: false },
    { name: "", kind: "", on: false },
    { name: "", kind: "", on: false },
  ];
  return (
    <Canvas {...card(460)}>
      <div className="absolute" style={{ left: u(30), right: u(-40), top: u(98), height: u(207) }}>
        <WindowFrame style={{ background: "#fff" }}>
          <div className="relative flex items-center" style={{ height: u(44), background: "#f6f6f6", borderBottom: `${u(0.5)} solid ${ink(0.1)}`, paddingLeft: u(84), gap: u(8) }}>
            <TrafficLights top={15} left={14} />
            <span style={{ fontSize: u(13), fontWeight: 600, color: ink(0.8) }}>Keychain Access</span>
            <span className="flex items-center" style={{ marginLeft: "auto", marginRight: u(70), gap: u(6), height: u(24), padding: `0 ${u(10)}`, width: u(150), borderRadius: u(7), background: ink(0.05), fontSize: u(11.5), color: ink(0.6) }}>
              <Sym icon={Search} size={10} color={ink(0.4)} weight={2} />
              Cra
            </span>
          </div>
          <div className="flex" style={{ height: u(26), alignItems: "center", padding: `0 ${u(16)}`, fontSize: u(11), color: ink(0.45), borderBottom: `${u(0.5)} solid ${ink(0.08)}` }}>
            <span style={{ width: u(210) }}>Name</span>
            <span style={{ width: u(160) }}>Kind</span>
            <span>Keychain</span>
          </div>
          {rows.map((r, i) => (
            <div key={i} className="flex items-center" style={{ height: u(34), padding: `0 ${u(16)}`, background: r.on ? "#2a62d9" : i % 2 ? "#f4f5f5" : "#fff", fontSize: u(12.5), color: r.on ? "#fff" : ink(0.8) }}>
              {r.on ? (
                <>
                  <span className="flex items-center" style={{ width: u(210), gap: u(8) }}>
                    <Sym icon={KeyRound} size={12} color="#fff" weight={1.8} />
                    {r.name}
                  </span>
                  <span style={{ width: u(160), opacity: 0.85 }}>{r.kind}</span>
                  <span style={{ opacity: 0.85 }}>login</span>
                </>
              ) : (
                <span className="rounded-full" style={{ width: u(120 + i * 20), height: u(7), background: ink(0.06) }} />
              )}
            </div>
          ))}
        </WindowFrame>
      </div>
    </Canvas>
  );
}

/** Two spaces on two profiles: each keeps its own cookies, sign-ins, site storage and cache. */
export function ProfilesArt() {
  const keeps = ["Cookies", "Sign-ins", "Site storage", "Cache"];
  const spaces = [
    { theme: themes.studio, name: "Work", profile: "Work" },
    { theme: themes.personal, name: "Personal", profile: "Personal" },
  ];
  return (
    <Canvas {...card(460)}>
      <div className="absolute flex items-stretch" style={{ left: u(30), right: u(30), top: u(52), height: u(300), gap: u(14) }}>
        {spaces.map((s) => {
          const p = palette(s.theme);
          return (
            <div key={s.name} className="relative flex-1 overflow-hidden" style={{ borderRadius: u(16), boxShadow: `0 0 0 ${u(0.5)} ${ink(0.15)}, 0 ${u(10)} ${u(30)} ${ink(0.12)}` }}>
              <SpaceBackground p={p}>
                <div className="relative flex h-full flex-col" style={{ padding: u(16), gap: u(10) }}>
                  <span className="flex items-center" style={{ gap: u(8), fontSize: u(14), fontWeight: 600, color: p.textPrimary }}>
                    <span>{s.theme.emoji}</span>
                    {s.name}
                  </span>
                  <span style={{ fontSize: u(11), color: p.textSecondary }}>Profile: {s.profile}</span>
                  <div className="mt-auto flex flex-col" style={{ gap: u(6) }}>
                    {keeps.map((k) => (
                      <span key={k} className="flex items-center" style={{ gap: u(8), height: u(30), padding: `0 ${u(10)}`, borderRadius: u(8), background: p.selectedFill, fontSize: u(12), color: p.textPrimary }}>
                        <Sym icon={Lock} size={10} color={p.textSecondary} weight={2} />
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </SpaceBackground>
            </div>
          );
        })}
      </div>
      <span
        className="absolute flex items-center justify-center rounded-full bg-white"
        style={{ left: "50%", top: u(186), width: u(30), height: u(30), transform: "translate(-50%, -50%)", boxShadow: lift, color: ink(0.5) }}
      >
        <Sym icon={X} size={11} weight={2.4} color={ink(0.5)} />
      </span>
    </Canvas>
  );
}
