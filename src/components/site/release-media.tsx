"use client";

import { useEffect, useRef } from "react";
import type { ReleaseMedia as Media } from "@/content/releases";

const frames = {
  column: "block h-auto w-full rounded-[12px] border border-black/10 bg-black/[0.03]",
  stage: "block h-auto w-full rounded-[8px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12),0_30px_60px_-24px_rgba(0,0,0,0.45)] md:rounded-[10px]",
};

/**
 * A highlight's clip or still. Clips loop muted while on screen and pause off
 * screen; with reduced motion they wait on the poster with controls instead.
 * `column` sits in a reading column at its capture size; `stage` floats on a
 * release page's painted stage, which must be a size container (cqw, cqh).
 */
export function ReleaseMedia({ media, fit = "column" }: { media: Media; fit?: "column" | "stage" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const isVideo = media.src.endsWith(".mp4");
  const natural = media.width / (media.density ?? 2);
  const frame = frames[fit];

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      className={fit === "column" ? "mt-[20px]" : "relative z-[2] m-0"}
      style={
        fit === "column"
          ? { maxWidth: natural }
          : { width: `min(${natural}px, 86cqw, calc(82cqh * ${(media.width / media.height).toFixed(4)}))` }
      }
    >
      {isVideo ? (
        <video
          ref={ref}
          className={frame}
          width={media.width}
          height={media.height}
          poster={media.poster}
          aria-label={media.alt}
          muted
          loop
          playsInline
          preload={media.poster ? "none" : "metadata"}
        >
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static files sized at capture; no optimiser needed
        <img className={frame} src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" />
      )}
    </figure>
  );
}
