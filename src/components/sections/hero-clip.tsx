"use client";

import { useEffect, useRef } from "react";
import { Canvas, u, WindowFrame } from "@/components/mockups/primitives";
import { hero } from "@/content/site";

/** The clip's window at 1x: the take's 2804×1764 px crop is 1402×882 pt; its corners are 20 pt. */
const WIDTH = 1402;
const HEIGHT = 882;

/**
 * Side b of the "hero" A/B test (lib/ab-tests.ts): Cra itself in the hero's window, a muted loop cut from the
 * 12 Nov one-take recording of the real app (public/hero/, made by scripts/hero-clip.py). Nothing loads until
 * this side is the one showing (side a's visitors never fetch it: the poster is a background of a hidden element and the
 * video gets its source here); the poster stays under Reduce Motion, and the video pauses off screen.
 */
export function HeroClip({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    // Side a: the wrapper hides this side, so it has no boxes. AbTest has marked its side before this runs.
    if (!video || video.getClientRects().length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.src = window.matchMedia("(min-width: 768px)").matches ? hero.clip.src : hero.clip.srcSmall;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas width={WIDTH} height={HEIGHT} className={className}>
      <WindowFrame style={{ borderRadius: u(20), backgroundImage: `url(${hero.clip.poster})`, backgroundSize: "cover" }}>
        <video ref={ref} muted loop playsInline preload="none" aria-label={hero.clip.alt} className="block h-full w-full object-cover" />
      </WindowFrame>
    </Canvas>
  );
}
