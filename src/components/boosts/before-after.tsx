"use client";

import { useState } from "react";

/** The page without and with the Boost, one over the other; the handle (or the arrow keys) moves the line. */
export function BeforeAfter({ slug, name }: { slug: string; name: string }) {
  const [split, setSplit] = useState(50);
  return (
    <figure className="relative overflow-hidden rounded-[14px] border-[0.5px] border-black/25 bg-light-grey select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/boosts/${slug}/before.webp`} alt={`The page without ${name}`} className="block w-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/boosts/${slug}/after.webp`}
        alt={`The page with ${name}`}
        className="absolute inset-0 block w-full"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.3)]" style={{ left: `${split}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-[36px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[13px] text-black/60 shadow-nav">
          ⇆
        </span>
      </div>
      <span className="caption absolute top-[12px] left-[12px] rounded-[20px] bg-white/90 px-[10px] py-[4px] text-[10px] text-black/60 shadow-nav">Without</span>
      <span className="caption absolute top-[12px] right-[12px] rounded-[20px] bg-white/90 px-[10px] py-[4px] text-[10px] text-black/60 shadow-nav">With {name}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Compare the page without and with the Boost"
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </figure>
  );
}
