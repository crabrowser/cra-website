import { ImageResponse } from "next/og";
import { brandColours, brandTile, marks, type BrandPart } from "@/components/site/brand-marks";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card: the app icon on the hero colour with the name and tagline. */
export default function OpenGraphImage() {
  const parts: readonly BrandPart[] = marks.segments;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          background: "linear-gradient(160deg, #3b63ff 0%, #2f55f0 55%, #1d3ed1 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="260" height="260" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="14.3" fill={brandTile.a} />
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
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 120, lineHeight: 1, letterSpacing: -4 }}>{site.name}</div>
          <div style={{ fontSize: 40, lineHeight: 1.2, opacity: 0.9 }}>{site.tagline}</div>
          <div style={{ fontSize: 24, lineHeight: 1.2, opacity: 0.7, marginTop: 10 }}>A native browser for macOS</div>
        </div>
      </div>
    ),
    size,
  );
}
