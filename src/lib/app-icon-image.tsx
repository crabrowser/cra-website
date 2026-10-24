import { ImageResponse } from "next/og";
import { brandColours, brandTile, marks, type BrandPart } from "@/components/site/brand-marks";

/** The app icon as a PNG of any size, for Apple touch icons and the web manifest. */
export function appIconResponse(size: number) {
  const parts: readonly BrandPart[] = marks.segments;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect width="64" height="64" fill={brandTile.a} />
          <g transform="translate(3.84 3.84) scale(0.88)">
            {parts.map((p, i) =>
              p.kind === "stroke" ? (
                <path key={`o${i}`} d={p.d} fill="none" stroke="#fff" strokeWidth={p.w + 7} strokeLinecap="round" />
              ) : (
                <circle key={`o${i}`} cx={p.cx} cy={p.cy} r={p.r + 3.5} fill="#fff" />
              ),
            )}
            {parts.map((p, i) =>
              p.kind === "stroke" ? (
                <path key={`i${i}`} d={p.d} fill="none" stroke={brandColours[p.layer]} strokeWidth={p.w} strokeLinecap="round" />
              ) : (
                <circle key={`i${i}`} cx={p.cx} cy={p.cy} r={p.r} fill={brandColours[p.layer]} />
              ),
            )}
          </g>
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
