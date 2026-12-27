"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { Archive, ArrowDownToLine, PictureInPicture2, type LucideIcon } from "lucide-react";
import { cn } from "cn";
import { KeyCombo } from "@/components/site/kbd";
import type { Feature } from "@/content/features";
import type { ReleaseMedia } from "@/content/releases";

/**
 * Small captures (sidebar crops, a menu, a card) sit on a tinted pad at their
 * own size; window-sized clips run edge to edge. Tall ones are capped so one
 * sidebar clip doesn't take a whole column.
 */
export function isSmall(media: ReleaseMedia) {
  return media.width / (media.density ?? 2) < 700 || media.height > media.width;
}

/**
 * True once the element is within two screens of the viewport. A video's poster has no `loading="lazy"`, so
 * without this the wall asks for all of its posters, over 150, before anyone scrolls.
 */
function useNearViewport<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "200% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, near] as const;
}

type Props = {
  media: ReleaseMedia;
  /** Tile: poster first, played by the wall. Large: plays on open. */
  size: "tile" | "large";
  className?: string;
  /** Replaces the clip's own first-frame poster. */
  poster?: string;
  onPlayingChange?: (playing: boolean) => void;
};

export const FeatureMedia = forwardRef<HTMLVideoElement, Props>(function FeatureMedia({ media, size, className, poster, onPlayingChange }, ref) {
  const [box, near] = useNearViewport<HTMLDivElement>();
  const small = isSmall(media);
  const isVideo = media.src.endsWith(".mp4");
  const cap = size === "tile" ? "max-h-[400px]" : "max-h-[min(62dvh,640px)]";
  const fit = small ? cn("mx-auto block h-auto w-auto max-w-full rounded-[8px]", cap) : cn("block h-auto w-full", size === "large" && cap, "object-contain");

  return (
    <div
      ref={box}
      className={cn(
        "overflow-hidden",
        small ? "flex items-center justify-center bg-hero-pale p-[20px] md:p-[28px]" : "bg-black/[0.03]",
        className,
      )}
    >
      {isVideo ? (
        <video
          ref={ref}
          className={fit}
          style={small ? { maxWidth: media.width / (media.density ?? 2) } : undefined}
          width={media.width}
          height={media.height}
          poster={near || size === "large" ? (poster ?? media.poster) : undefined}
          aria-label={media.alt}
          muted
          loop
          playsInline
          preload={size === "large" ? "auto" : "none"}
          onPlaying={() => onPlayingChange?.(true)}
          onPause={() => onPlayingChange?.(false)}
        >
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static files sized at capture; no optimiser needed
        <img
          className={fit}
          style={small ? { maxWidth: media.width / (media.density ?? 2) } : undefined}
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
        />
      )}
    </div>
  );
});

const icons: Record<string, LucideIcon> = { pip: PictureInPicture2, import: ArrowDownToLine, today: Archive };

/** For features with no capture: their shortcuts, set large on the cobalt tint. */
export function KeysArt({ feature, size }: { feature: Feature; size: "tile" | "large" }) {
  const keys = feature.keys ?? [];
  return (
    <div
      className={cn(
        "bg-grain flex flex-col items-center justify-center gap-[14px] overflow-hidden bg-hero-pale",
        size === "tile" ? "aspect-[16/9]" : "aspect-[16/7]",
      )}
    >
      {keys.length ? (
        keys.map((combo) => (
          <KeyCombo
            key={combo.join("")}
            keys={combo}
            className="relative z-[2] gap-[8px] [&_kbd]:h-[52px] [&_kbd]:min-w-[52px] [&_kbd]:rounded-[12px] [&_kbd]:px-[14px] [&_kbd]:text-[22px] [&_kbd]:shadow-[inset_0_-3px_0_var(--border),0_8px_20px_-10px_rgba(29,62,209,0.35)]"
          />
        ))
      ) : (
        (() => {
          const Icon = icons[feature.id] ?? PictureInPicture2;
          return <Icon className="relative z-[2] size-[56px] text-hero" strokeWidth={1.25} aria-hidden />;
        })()
      )}
    </div>
  );
}
