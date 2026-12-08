import type { CSSProperties } from "react";

type Layout = {
  strip: { columnGap?: string; animationDuration?: string } & CSSProperties;
  copy: { columnGap: string; paddingRight: string } & CSSProperties;
};

/**
 * Inline styles for a Marquee's strip and its two copies. The strip slides by half its own width,
 * so the copies must touch: each copy carries its trailing gap as right padding instead of the
 * strip putting a gap between them (#1381, where that gap made every wrap jump by half of it).
 *
 * `seconds` sets the strip's own animation-duration. A class like
 * `[--animate-marquee:...]` can't change it: globals.css declares the theme `inline`, so
 * `animate-marquee` compiles to the literal 38 s.
 */
export function marqueeLayout(gap: number, seconds?: number): Layout {
  return {
    strip: seconds ? { animationDuration: `${seconds}s` } : {},
    copy: { columnGap: `${gap}px`, paddingRight: `${gap}px` },
  };
}
