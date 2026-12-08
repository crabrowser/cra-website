"use client";

import { useState } from "react";
import { BADGES, type Badge } from "@/content/badges";
import { Marquee } from "./marquee";

/**
 * A badge whose image doesn't exist yet (a listing that isn't live) hides
 * itself rather than showing a broken image. The <a href> stays in the
 * server-rendered HTML either way, which is what directory verifiers read.
 * Its box comes from the badge's width and height, not from the image, so a
 * lazy image that loads late doesn't widen its copy of the marquee (#1381).
 */
function BadgeLink({ badge, onBroken }: { badge: Badge; onBroken: () => void }) {
  return (
    <a
      href={badge.href}
      target="_blank"
      rel={badge.rel ?? "noopener"}
      className="flex h-[44px] shrink-0 items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge.src}
        alt={badge.alt}
        width={badge.width}
        height={badge.height}
        className="h-[32px] w-auto max-w-none object-contain"
        style={{ aspectRatio: `${badge.width} / ${badge.height}` }}
        loading="lazy"
        draggable={false}
        onError={onBroken}
      />
    </a>
  );
}

/**
 * "Featured on" column at the right end of the footer links, on every page.
 * Which badges are broken is kept here, not per badge: the marquee draws every
 * badge twice, and a badge hidden in one copy only (the other copy's lazy
 * image not loaded yet) left the copies different widths, so the loop jumped.
 */
export function FeaturedOn({ className }: { className?: string }) {
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());
  const hide = (href: string) =>
    setBroken((was) => (was.has(href) ? was : new Set(was).add(href)));
  return (
    <div className={className}>
      <h3 className="caption">Featured on</h3>
      <Marquee
        gap={24}
        seconds={160}
        className="mt-[10px] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [&:hover_.animate-marquee]:[animation-play-state:paused]"
      >
        {BADGES.filter((badge) => !broken.has(badge.href)).map((badge) => (
          <BadgeLink key={badge.href} badge={badge} onBroken={() => hide(badge.href)} />
        ))}
      </Marquee>
    </div>
  );
}
