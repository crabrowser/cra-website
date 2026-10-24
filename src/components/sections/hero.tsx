import { HeroWindow } from "@/components/mockups/hero-window";
import { HeroCanvas } from "./hero-canvas";
import { hero } from "@/content/site";

/**
 * Full-bleed hero in the brand colour. Layered like the reference: a live
 * shader background (CSS dapple as fallback), a thin serif line at the top,
 * a giant serif wordmark, and the app window in front of it. The white curve
 * and download pill come from the DownloadDock, which overlaps the bottom.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[1] -mb-[190px] h-[100svh] min-h-[640px] overflow-hidden bg-hero text-white md:-mb-[140px]"
    >
      <Dapple />
      <HeroCanvas className="pointer-events-none absolute inset-0 h-full w-full" />

      <h1 className="font-serif absolute inset-x-6 top-[104px] text-center text-[28px] leading-[1.1] tracking-[-0.03em] text-balance md:inset-x-0 md:top-[7.8vw] md:text-[max(28px,2.7vw)]">
        {hero.headline}
      </h1>

      <div
        aria-hidden
        className="font-wordmark pointer-events-none absolute left-1/2 top-[168px] w-[min(80vw,480px)] -translate-x-1/2 text-center text-[min(50vw,300px)] leading-[0.9] tracking-[-0.02em] select-none md:top-[12.8vw] md:w-[53vw] md:text-[33vw]"
      >
        {hero.wordmark}
      </div>

      <div className="absolute left-1/2 top-[262px] w-[min(calc(100vw-32px),568px)] -translate-x-1/2 md:top-[27.6vw] md:w-[77.4vw]">
        <HeroWindow />
      </div>

      {/* Soft shadow where the page curve meets the hero, like the reference edge shadow. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[40px] bg-linear-to-t from-black/8 to-transparent" />
    </section>
  );
}

/** CSS stand-in for the shader: drifting soft blobs plus grain. Visible until WebGL draws. */
function Dapple() {
  return (
    <div aria-hidden className="bg-grain pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-[-10%] animate-dapple motion-reduce:animate-none">
        <div className="absolute left-[-5%] top-[-10%] h-[70%] w-[55%] rounded-[45%_55%_50%_50%] bg-hero-deep/70 blur-[70px]" />
        <div className="absolute left-[35%] top-[30%] h-[55%] w-[45%] rounded-[55%_45%_60%_40%] bg-hero-deep/55 blur-[80px]" />
        <div className="absolute right-[-10%] top-[-5%] h-[60%] w-[50%] rounded-[50%_50%_40%_60%] bg-hero-deep/60 blur-[70px]" />
        <div className="absolute left-[10%] bottom-[-10%] h-[50%] w-[60%] rounded-[60%_40%_50%_50%] bg-hero-deep/50 blur-[90px]" />
      </div>
    </div>
  );
}
