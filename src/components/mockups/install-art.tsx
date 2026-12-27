"use client";

import { useSyncExternalStore, type JSX } from "react";
import { Canvas, palette, themes, TrafficLights, u } from "./primitives";
import { CommandBar } from "./illustrations";
import type { thanks } from "@/content/site";

/*
 * The three pictures on the install guide (/download/thanks), one per step,
 * cropped into 335 × 300 cards. Each is drawn from the real thing:
 * the DMG window from resources/dmg (same background, icon size and positions),
 * the import progress line from Cra's ImportFlowViews, and the command bar from
 * the landing page's mockup kit.
 */

type Art = (typeof thanks.steps)[number]["art"];

/** Card canvases keep the 335 × 300 card's aspect; a wider one shows more of the picture, smaller. */
const card = (width: number) => ({ width, height: Math.round((width * 300) / 335) });

/* ── 1. Cra.dmg, as Finder opens it ── */

/** Icon centres and size from resources/dmg/settings.py; the window is 800 × 400 pt plus Finder's title bar. */
const dmg = { titleBar: 32, icon: 212, cra: { x: 190, y: 180 }, apps: { x: 610, y: 180 }, label: 16 };

function DmgIcon({ src, name, at, alias }: { src: string; name: string; at: { x: number; y: number }; alias?: boolean }) {
  const half = dmg.icon / 2;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- the real app and folder icons, as Finder draws them */}
      <img loading="lazy" alt="" src={src} className="absolute" style={{ left: u(at.x - half), top: u(at.y - half), width: u(dmg.icon), height: u(dmg.icon) }} />
      {alias ? (
        <span
          className="absolute flex items-center justify-center rounded-full"
          style={{
            left: u(at.x - half + 5),
            top: u(at.y + half - 57),
            width: u(52),
            height: u(52),
            background: "rgb(246 246 246)",
            boxShadow: `0 ${u(1)} ${u(3)} rgb(0 0 0 / 0.3), inset 0 0 0 ${u(0.5)} rgb(0 0 0 / 0.12)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Finder's alias arrow */}
          <img loading="lazy" alt="" src="/download/alias-arrow.png" style={{ width: u(22), height: u(27.5), marginLeft: u(2) }} />
        </span>
      ) : null}
      <span
        className="absolute text-center"
        style={{ left: u(at.x - 100), width: u(200), top: u(at.y + half + 16), fontSize: u(dmg.label), color: "rgb(0 0 0 / 0.85)" }}
      >
        {name}
      </span>
    </>
  );
}

function DmgArt() {
  // Wide enough for the app, the chevron and most of Applications, which runs off the edge.
  return (
    <Canvas {...card(720)}>
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          left: u(36),
          top: u(104),
          width: u(800),
          height: u(400 + dmg.titleBar),
          borderRadius: u(16),
          boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.2), 0 ${u(18)} ${u(50)} rgb(0 0 0 / 0.16)`,
        }}
      >
        <div className="relative flex items-center justify-center" style={{ height: u(dmg.titleBar), background: "rgb(246 246 246)", borderBottom: `${u(0.5)} solid rgb(0 0 0 / 0.1)` }}>
          <TrafficLights top={9} left={12} />
          <span className="flex items-center" style={{ gap: u(6), fontSize: u(13), fontWeight: 600, color: "rgb(0 0 0 / 0.8)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the volume icon */}
            <img loading="lazy" alt="" src="/download/cra-icon.png" style={{ width: u(16), height: u(16) }} />
            Cra
          </span>
        </div>
        <div className="relative" style={{ height: u(400), backgroundImage: "url(/download/dmg-background.png)", backgroundSize: "100% 100%" }}>
          <DmgIcon src="/download/cra-icon.png" name="Cra" at={dmg.cra} />
          <DmgIcon src="/download/applications-folder.png" name="Applications" at={dmg.apps} alias />
        </div>
      </div>
    </Canvas>
  );
}

/* ── 2. Import from the browser you are using now ── */

type Source = { name: string; icon: string };

const sources = {
  arc: { name: "Arc", icon: "arc" },
  chrome: { name: "Chrome", icon: "chrome" },
  firefox: { name: "Firefox", icon: "firefox" },
  safari: { name: "Safari", icon: "safari" },
} satisfies Record<string, Source>;

/**
 * The browser this page is open in. Arc injects its
 * palette as CSS variables; the rest go by user agent. Chromium browsers Cra
 * can't tell apart from the user agent, and anyone undetected, see Arc.
 */
function detectSource(): Source {
  if (getComputedStyle(document.documentElement).getPropertyValue("--arc-palette-title")) return sources.arc;
  const ua = navigator.userAgent;
  if (/Firefox\//.test(ua)) return sources.firefox;
  if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return sources.safari;
  const brave = "brave" in navigator;
  if (/Chrome\//.test(ua) && !/Edg\/|OPR\//.test(ua) && !brave) return sources.chrome;
  return sources.arc;
}

const subscribe = () => () => {};

function ImportArt() {
  const source = useSyncExternalStore(subscribe, detectSource, () => sources.arc);
  const tile = 132;
  return (
    <Canvas {...card(560)}>
      <div className="absolute inset-x-0 flex items-center justify-center" style={{ top: u(150), gap: u(34) }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- the browser's own app icon, as Cra's import list shows it */}
        <img loading="lazy" alt="" src={`/mockups/browsers/${source.icon}.png`} style={{ width: u(tile), height: u(tile) }} />
        <span className="flex" style={{ gap: u(14) }}>
          {[0.25, 0.45, 0.7, 1].map((o) => (
            <span key={o} className="rounded-full" style={{ width: u(8), height: u(8), background: `rgb(0 0 0 / ${0.35 * o})` }} />
          ))}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- Cra's app icon */}
        <img loading="lazy" alt="" src="/download/cra-icon.png" style={{ width: u(tile + 18), height: u(tile + 18), filter: `drop-shadow(0 ${u(6)} ${u(14)} rgb(0 0 0 / 0.12))` }} />
      </div>
      <div className="absolute inset-x-0 flex justify-center" style={{ top: u(352) }}>
        <span
          className="flex items-center bg-white"
          style={{ gap: u(12), height: u(44), padding: `0 ${u(22)}`, borderRadius: u(22), fontSize: u(18), color: "rgb(0 0 0 / 0.75)", boxShadow: `0 ${u(1)} ${u(2)} rgb(0 0 0 / 0.06), inset 0 0 0 ${u(1)} rgb(0 0 0 / 0.06)` }}
        >
          <Spinner />
          Importing from {source.name}
        </span>
      </div>
    </Canvas>
  );
}

/** macOS's small indeterminate spinner: twelve ticks fading round. */
function Spinner() {
  return (
    <span className="relative animate-[spin_1s_steps(12)_infinite]" style={{ width: u(18), height: u(18) }} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-0 rounded-full"
          style={{ width: u(2), height: u(5), marginLeft: u(-1), background: `rgb(0 0 0 / ${0.15 + (0.6 * i) / 11})`, transform: `rotate(${i * 30}deg)`, transformOrigin: `50% ${u(9)}` }}
        />
      ))}
    </span>
  );
}

/* ── 3. ⌘T: the command bar ── */

function CommandBarArt() {
  return (
    <Canvas {...card(460)}>
      <CommandBar highlight={palette(themes.studio).commandHighlight} at={{ left: 40, top: 70 }} />
    </Canvas>
  );
}

const arts = { dmg: DmgArt, import: ImportArt, commandBar: CommandBarArt } satisfies Record<Art, () => JSX.Element>;

export function InstallArt({ art }: { art: Art }) {
  const Component = arts[art];
  return <Component />;
}
