import { ImportedFromArc } from "./hero-window";
import { Canvas, TrafficLights, u, WindowFrame } from "./primitives";

/*
 * Pictures for the reading pages, sized like /download/thanks' cards (335 × 300) so they
 * sit in an ArtCard next to InstallArt's. Each is drawn from what the Mac shows: the import
 * window from the hero, macOS's default-browser alert, and Cra's update-channel setting.
 */

const card = (width: number) => ({ width, height: Math.round((width * 300) / 335) });

/** Cra's import window after an Arc import, rising out of the hero's blue. */
export function ImportedArt() {
  return (
    <Canvas {...card(560)} className="bg-grain bg-hero">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "radial-gradient(120% 70% at 50% 0%, rgb(255 255 255 / 0.14), transparent 60%), radial-gradient(90% 60% at 50% 110%, rgb(10 20 120 / 0.55), transparent 70%)" }}
      />
      <div className="absolute" style={{ left: u(28), top: u(44), width: u(504), bottom: 0 }}>
        <ImportedFromArc />
      </div>
    </Canvas>
  );
}

/** The alert macOS shows when an app asks to be the default browser (macOS 14 and later). */
export function DefaultBrowserArt() {
  const button = {
    height: u(28),
    borderRadius: u(7),
    fontSize: u(13),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  } as const;
  return (
    <Canvas {...card(420)}>
      <div
        className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center text-center"
        style={{
          top: u(58),
          width: u(260),
          padding: `${u(20)} ${u(16)} ${u(16)}`,
          borderRadius: u(14),
          background: "rgb(236 236 236 / 0.96)",
          boxShadow: `0 0 0 ${u(0.5)} rgb(0 0 0 / 0.18), 0 ${u(20)} ${u(50)} rgb(0 0 0 / 0.22)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Cra's app icon, as the alert shows it */}
        <img loading="lazy" alt="" src="/download/cra-icon.png" style={{ width: u(64), height: u(64) }} />
        <p style={{ marginTop: u(12), fontSize: u(13), fontWeight: 700, lineHeight: 1.3, color: "rgb(0 0 0 / 0.85)" }}>
          Do you want to change your default web browser to “Cra” or keep using “Safari”?
        </p>
        <div className="flex w-full flex-col" style={{ marginTop: u(16), gap: u(8) }}>
          <span style={{ ...button, background: "#0a84ff", color: "#fff", fontWeight: 500 }}>Use “Cra”</span>
          <span style={{ ...button, background: "rgb(0 0 0 / 0.08)", color: "rgb(0 0 0 / 0.85)" }}>Keep “Safari”</span>
        </div>
      </div>
    </Canvas>
  );
}

/** Settings ▸ System ▸ About ▸ Update channel, with New picked, as every Mac starts. */
export function UpdateChannelArt() {
  const options = [
    { name: "New", body: "Each version the day it comes out", on: true },
    { name: "Stable", body: "Once it has held up on New", on: false },
  ];
  return (
    <Canvas {...card(420)}>
      <div className="absolute" style={{ left: u(40), right: u(40), top: u(70), height: u(262) }}>
        <WindowFrame style={{ background: "#fbfbfa" }}>
          <TrafficLights top={16} left={16} />
          <p className="absolute inset-x-0 text-center" style={{ top: u(13), fontSize: u(13), fontWeight: 600, color: "rgb(0 0 0 / 0.75)" }}>
            Advanced
          </p>
          <div className="absolute" style={{ left: u(22), right: u(22), top: u(58) }}>
            <p style={{ fontSize: u(12), fontWeight: 600, color: "rgb(0 0 0 / 0.45)", marginBottom: u(10) }}>Update channel</p>
            <div className="flex flex-col" style={{ gap: u(8) }}>
              {options.map((o) => (
                <div
                  key={o.name}
                  className="flex items-center"
                  style={{
                    gap: u(12),
                    padding: `${u(12)} ${u(14)}`,
                    borderRadius: u(12),
                    background: o.on ? "#fff" : "transparent",
                    boxShadow: o.on ? `0 0 0 ${u(1.5)} #2848e0, 0 ${u(2)} ${u(6)} rgb(0 0 0 / 0.06)` : `inset 0 0 0 ${u(1)} rgb(0 0 0 / 0.1)`,
                  }}
                >
                  <span
                    className="flex shrink-0 items-center justify-center rounded-full"
                    style={{ width: u(18), height: u(18), background: o.on ? "#2848e0" : "#fff", boxShadow: o.on ? "none" : `inset 0 0 0 ${u(1)} rgb(0 0 0 / 0.25)` }}
                  >
                    {o.on ? <span className="rounded-full bg-white" style={{ width: u(7), height: u(7) }} /> : null}
                  </span>
                  <span className="flex flex-col" style={{ gap: u(2) }}>
                    <span style={{ fontSize: u(14), fontWeight: 600, color: "rgb(0 0 0 / 0.85)" }}>{o.name}</span>
                    <span style={{ fontSize: u(12), color: "rgb(0 0 0 / 0.5)" }}>{o.body}</span>
                  </span>
                </div>
              ))}
            </div>
            <p style={{ marginTop: u(16), fontSize: u(11.5), lineHeight: 1.4, color: "rgb(0 0 0 / 0.45)" }}>
              Cra checks every 8 hours and installs updates when you quit.
            </p>
          </div>
        </WindowFrame>
      </div>
    </Canvas>
  );
}
