"use client";

import { useEffect, useRef } from "react";
import type { ReleaseMedia as Media } from "@/content/releases";

const frame = "block h-auto w-full rounded-[12px] border border-black/10 bg-black/[0.03]";

/**
 * A highlight's clip or still. Clips loop muted while on screen and pause off
 * screen; with reduced motion they wait on the poster with controls instead.
 */
export function ReleaseMedia({ media }: { media: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const isVideo = media.src.endsWith(".mp4");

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
    <figure className="mt-[20px]" style={{ maxWidth: media.width / (media.density ?? 2) }}>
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
          preload="metadata"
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
