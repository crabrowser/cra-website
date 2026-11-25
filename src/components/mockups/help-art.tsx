import Image from "next/image";
import type { ReactNode } from "react";
import { ArtCard } from "@/components/site/visual-page";
import { iphone } from "@/content/site";

/*
 * Pictures for /help that nothing else draws, and the frames it sets the others in. The
 * iPhone screens are the App Store captures the home page uses; the engines card lists the
 * services the protected-media guide names; the terminal runs the scripting guide's own
 * commands, passed in from src/content/help.ts.
 */

/** A home-page feature picture (a window cut off at the bottom) in the grey card, fading out. */
export function CroppedArt({ children }: { children: ReactNode }) {
  return (
    <ArtCard>
      <div className="drop-shadow-art px-[24px] pt-[32px] md:px-[40px] md:pt-[44px]">
        <div className="mask-fade-bottom overflow-hidden rounded-t-[12px]">{children}</div>
      </div>
    </ArtCard>
  );
}

/** A whole window in the grey card, with a margin all round. */
export function FramedArt({ children }: { children: ReactNode }) {
  return (
    <ArtCard>
      <div className="drop-shadow-art p-[20px] md:p-[32px]">{children}</div>
    </ArtCard>
  );
}

/** Two of the iPhone app's screens, as on the home page's iPhone band. */
export function IPhoneArt() {
  return (
    <ArtCard>
      <div className="flex justify-center gap-[14px] px-[24px] pt-[32px] pb-[28px] md:gap-[22px] md:pt-[40px] md:pb-[36px]">
        {iphone.shots.slice(0, 2).map((shot, i) => (
          <div
            key={shot.src}
            className={`w-[40%] max-w-[190px] overflow-hidden rounded-[22px] border-[4px] border-black/85 bg-black shadow-[0_16px_40px_rgba(0,0,0,0.16)] md:rounded-[30px] md:border-[5px] ${i === 1 ? "translate-y-[14px]" : ""}`}
          >
            <Image src={shot.src} alt="" width={402} height={874} sizes="190px" className="block h-auto w-full rounded-[18px] md:rounded-[25px]" />
          </div>
        ))}
      </div>
    </ArtCard>
  );
}

const fairPlay = ["Spotify", "Netflix", "Disney+", "Prime Video", "Max", "Hulu", "Apple TV", "Apple Music"];

/** Which engine plays what: the listed services in Safari’s engine with FairPlay, everything else in Chromium. */
export function EnginesArt() {
  return (
    <ArtCard>
      <div className="flex flex-col gap-[12px] p-[22px] text-left md:p-[36px]">
        <div className="rounded-[16px] bg-white p-[18px] shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_12px_30px_-12px_rgb(0_0_0/0.18)] md:p-[22px]">
          <p className="caption text-black/45">Safari’s engine · FairPlay</p>
          <ul className="mt-[14px] flex flex-wrap gap-[6px]">
            {fairPlay.map((s) => (
              <li key={s} className="rounded-full bg-black/[0.05] px-[11px] py-[4px] text-[13.5px] text-black/75">
                {s}
              </li>
            ))}
            <li className="rounded-full border border-dashed border-black/20 px-[11px] py-[3px] text-[13.5px] text-black/50">Sites you switch or Cra moves</li>
          </ul>
        </div>
        <div className="rounded-[16px] bg-white/60 p-[18px] shadow-[0_0_0_0.5px_rgb(0_0_0/0.08)] md:p-[22px]">
          <p className="caption text-black/45">Chromium</p>
          <p className="mt-[10px] text-[15px] text-black/60">Everything else, with extensions and Chrome’s DevTools.</p>
        </div>
      </div>
    </ArtCard>
  );
}

/** A Terminal window running the scripting guide's commands. Not Cra's UI: the shell's side. */
export function TerminalArt({ commands }: { commands: readonly string[] }) {
  return (
    <ArtCard>
      <div className="p-[20px] md:p-[32px]">
        <div className="overflow-hidden rounded-[14px] bg-[#16171d] text-left font-mono text-[12px] leading-[1.65] text-white/80 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/20 md:text-[13px]">
          <div className="relative flex h-[34px] items-center border-b border-white/8 px-[14px]">
            <span className="flex gap-[8px]">
              <span className="size-[12px] rounded-full bg-[#ff5f57]" />
              <span className="size-[12px] rounded-full bg-[#febc2e]" />
              <span className="size-[12px] rounded-full bg-[#28c840]" />
            </span>
            <span className="absolute inset-x-0 text-center text-[12px] text-white/40">Terminal</span>
          </div>
          <ol className="flex flex-col gap-[10px] px-[16px] py-[18px] md:px-[22px] md:py-[22px]">
            {commands.map((c) => (
              <li key={c} className="flex gap-[10px] [overflow-wrap:anywhere]">
                <span className="shrink-0 text-white/35">$</span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ArtCard>
  );
}
