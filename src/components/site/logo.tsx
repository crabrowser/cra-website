import { cn } from "cn";
import { brandColours, brandTile, marks, type BrandPart } from "./brand-marks";

type Tone = "color" | "mono";

type MarkProps = {
  className?: string;
  /** Multicolour ribbons with the white sticker edge, or a single colour that inherits `currentColor`. */
  tone?: Tone;
  /** On dark surfaces the ribbons use normal blending so the colours stay bright. */
  onDark?: boolean;
  /** Which saved mark to draw. Segments is the primary mark. */
  mark?: keyof typeof marks;
};

function Outline({ part }: { part: BrandPart }) {
  return part.kind === "stroke" ? (
    <path d={part.d} fill="none" stroke="#fff" strokeWidth={part.w + 7} strokeLinecap="round" strokeLinejoin="round" />
  ) : (
    <circle cx={part.cx} cy={part.cy} r={part.r + 3.5} fill="#fff" />
  );
}

function Ink({ part, colour, blend }: { part: BrandPart; colour: string; blend: boolean }) {
  const style = blend ? { mixBlendMode: "multiply" as const, opacity: 0.92 } : undefined;
  return part.kind === "stroke" ? (
    <path d={part.d} fill="none" stroke={colour} strokeWidth={part.w} strokeLinecap="round" strokeLinejoin="round" style={style} />
  ) : (
    <circle cx={part.cx} cy={part.cy} r={part.r} fill={colour} style={style} />
  );
}

/** The Cra mark. Four-segment C by default. */
export function LogoMark({ className, tone = "color", onDark = false, mark = "segments" }: MarkProps) {
  const parts: readonly BrandPart[] = marks[mark];
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-7", className)}>
      {tone === "color" ? parts.map((p, i) => <Outline key={`o${i}`} part={p} />) : null}
      {parts.map((p, i) => (
        <Ink key={`i${i}`} part={p} colour={tone === "color" ? brandColours[p.layer] : "currentColor"} blend={tone === "color" && !onDark} />
      ))}
    </svg>
  );
}

/** The macOS-style app icon: the mark on the sand tile with a soft shadow. */
export function AppIcon({ className, mark = "segments" }: { className?: string; mark?: keyof typeof marks }) {
  const parts: readonly BrandPart[] = marks[mark];
  const id = `cra-tile-${mark}`;
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-16", className)}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={brandTile.a} />
          <stop offset="1" stopColor={brandTile.b} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14.3" fill={`url(#${id})`} />
      <g transform="translate(3.84 3.84) scale(0.88)">
        <g opacity="0.18" transform="translate(0 2.5)" style={{ filter: "blur(1.5px)" }}>
          {parts.map((p, i) =>
            p.kind === "stroke" ? (
              <path key={i} d={p.d} fill="none" stroke="#000" strokeWidth={p.w + 7} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <circle key={i} cx={p.cx} cy={p.cy} r={p.r + 3.5} fill="#000" />
            ),
          )}
        </g>
        {parts.map((p, i) => <Outline key={`o${i}`} part={p} />)}
        {parts.map((p, i) => <Ink key={`i${i}`} part={p} colour={brandColours[p.layer]} blend />)}
      </g>
    </svg>
  );
}

/** Mark plus the serif wordmark. */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className={markClassName} />
      <span className="font-serif text-[26px] leading-none tracking-[-0.02em]">Cra</span>
    </span>
  );
}

/** GitHub mark; lucide no longer ships brand icons. */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" className={cn("size-4", className)}>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.2c0 5.17 3.3 9.56 7.86 11.1.58.1.79-.26.79-.57v-2.1c-3.2.7-3.87-1.4-3.87-1.4-.52-1.36-1.28-1.72-1.28-1.72-1.04-.73.08-.72.08-.72 1.15.08 1.76 1.21 1.76 1.21 1.03 1.8 2.7 1.28 3.36.98.1-.76.4-1.28.73-1.57-2.55-.3-5.23-1.3-5.23-5.8 0-1.28.45-2.33 1.2-3.15-.12-.3-.52-1.5.11-3.12 0 0 .98-.32 3.2 1.2a10.9 10.9 0 0 1 5.84 0c2.22-1.52 3.2-1.2 3.2-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.87 1.2 3.15 0 4.51-2.69 5.5-5.25 5.79.41.36.78 1.07.78 2.16v3.2c0 .31.2.68.8.57A11.7 11.7 0 0 0 23.5 12.2 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
