import { HeroWindow } from "@/components/mockups/hero-window";
import { HeroCanvas } from "./hero-canvas";
import { hero } from "@/content/site";
import { AbTest } from "@/components/site/ab-test";
import { HeroClip } from "./hero-clip";

/**
 * Full-bleed hero in the brand colour. Layered like the reference: a live
 * shader background (CSS dapple as fallback), a thin serif line at the top
 * and the app window below it. The white curve
 * and download pill come from the DownloadDock, which overlaps the bottom.
 * Phones and tablets stack the two and size the hero to them instead of the viewport,
 * tucking the window's bottom edge under the curve.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[1] -mb-[160px] flex flex-col items-center overflow-hidden bg-hero px-4 pt-[104px] pb-[130px] text-white md:pt-[128px] lg:-mb-[140px] lg:block lg:h-[100svh] lg:min-h-[640px] lg:p-0"
    >
      <Dapple />
      <HeroCanvas className="pointer-events-none absolute inset-0 h-full w-full" />

      <h1 className="relative max-w-[22ch] text-center font-sans text-[28px] leading-[1.1] font-medium tracking-[-0.035em] text-balance lg:absolute lg:inset-x-0 lg:top-[max(96px,7.8vw)] lg:max-w-none md:text-[max(28px,2.7vw)]">
        {hero.headline}
      </h1>

      <div className="relative mt-[36px] w-full max-w-[568px] md:mt-[48px] md:max-w-[680px] lg:absolute lg:left-1/2 lg:mt-0 lg:top-[max(150px,14vw)] lg:w-[77.4vw] lg:max-w-none lg:-translate-x-1/2">
        {/* A/B test: the window as drawn, or a recording of Cra (lib/ab-tests.ts). */}
        <AbTest test="hero" a={<HeroWindow />} b={<HeroClip />} />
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
