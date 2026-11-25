import type { ReactNode } from "react";
import { cn } from "cn";
import { brandColours, marks } from "@/components/site/brand-marks";

/*
 * Pieces for /design-notes, on top of logo.tsx and visual-page.tsx: one segment of the
 * mark picked out of the others, and the hairline swatch and specimen cards the mark's
 * and the site's colours sit on.
 */

type Layer = keyof typeof brandColours;

/** The whole C in a faint grey with one segment in its colour and its white sticker edge, as it sits in the mark. */
export function SegmentSpotlight({ layer, className }: { layer: Layer; className?: string }) {
  const parts = marks.segments;
  const lit = parts.filter((p) => p.layer === layer);
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-full", className)}>
      {parts.map((p, i) => (
        <path key={`g${i}`} d={p.d} fill="none" stroke="#e7e7e7" strokeWidth={p.w} strokeLinecap="round" />
      ))}
      {lit.map((p, i) => (
        <path key={`o${i}`} d={p.d} fill="none" stroke="#fff" strokeWidth={p.w + 7} strokeLinecap="round" />
      ))}
      {lit.map((p, i) => (
        <path key={`c${i}`} d={p.d} fill="none" stroke={brandColours[p.layer]} strokeWidth={p.w} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** A colour as a big swatch with its name, what it stands for and its value. */
export function Swatch({
  colour,
  name,
  meaning,
  value,
  children,
  dark = false,
  short = false,
  className,
}: {
  colour: string;
  name: string;
  meaning?: string;
  value: string;
  /** Drawn on the swatch, such as a segment of the mark. */
  children?: ReactNode;
  dark?: boolean;
  /** A wide, low swatch, for a row of three. */
  short?: boolean;
  className?: string;
}) {
  return (
    <li className={cn("flex flex-col overflow-hidden rounded-[20px] border-[0.5px] border-black/20 bg-white/70", className)}>
      <div className={cn("relative flex items-center justify-center shadow-[inset_0_-0.5px_0_rgb(0_0_0/0.1)]", short ? "aspect-[16/7]" : "aspect-[4/3]")} style={{ background: colour }}>
        {children}
        <span className={cn("absolute bottom-[12px] left-[14px] font-mono text-[12.5px] tracking-[0.02em]", dark ? "text-white/80" : "text-black/55")}>{value}</span>
      </div>
      <div className="flex flex-col gap-[2px] p-[16px] md:p-[18px]">
        <span className="text-[16px] leading-[1.35] font-medium text-black/85">{name}</span>
        {meaning ? <span className="text-[14.5px] leading-[1.45] text-pretty text-black/55">{meaning}</span> : null}
      </div>
    </li>
  );
}

/** A face set big, with its name and what the site uses it for. */
export function TypeSpecimen({ family, name, use, sample }: { family: string; name: string; use: string; sample: string }) {
  return (
    <div className="flex flex-col justify-between gap-[28px] overflow-hidden rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[22px] md:p-[32px]">
      <div className="flex items-end justify-between gap-[16px]">
        <span className={cn("text-[120px] leading-[0.8] tracking-[-0.03em] text-black/85 md:text-[160px]", family)}>Aa</span>
        <span className="caption pb-[6px] text-right text-black/40">{use}</span>
      </div>
      <div className="flex flex-col gap-[8px]">
        <span className={cn("text-[28px] leading-[1.1] text-black/85 md:text-[32px]", family, family === "font-serif" && "tracking-[-0.02em]")}>{name}</span>
        <span className={cn("text-[15px] leading-[1.5] text-pretty text-black/50", family === "font-serif" && "font-serif text-[20px] leading-[1.3]")}>{sample}</span>
      </div>
    </div>
  );
}
