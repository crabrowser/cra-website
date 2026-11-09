import type { Release } from "./releases";

/**
 * The shape of a release clip, so it fills the release page's painted stage
 * (11:7, the clip window's 1100 x 700 pt). A full-window recording encodes to
 * 1520 x 967 at density 2. Portrait crops and thin strips shrink to a sliver on
 * the stage, so they're refused for every release after `since`; older clips
 * stay as they shipped.
 *
 * cra's scripts/clips/check-release-media.sh (tag push) and
 * scripts/release-clip.sh (encoding) apply the same numbers.
 */
export const clipRules = {
  since: "0.1.38",
  minRatio: 1.5,
  maxRatio: 1.65,
  minWidth: 1400,
  density: 2,
} as const;

const newer = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

/** Every clip or still that breaks the rules, as one line each; empty when all is well. */
export function clipShapeProblems(releases: readonly Release[]): string[] {
  const problems: string[] = [];
  for (const r of releases) {
    if (newer(clipRules.since, r.version)) continue;
    for (const h of r.highlights) {
      const m = h.media;
      if (!m) continue;
      const ratio = m.width / m.height;
      const why = [
        ratio < clipRules.minRatio || ratio > clipRules.maxRatio
          ? `is ${m.width} x ${m.height} (${ratio.toFixed(2)}:1), not landscape ${clipRules.minRatio}–${clipRules.maxRatio}:1 like the 11:7 window`
          : null,
        m.width < clipRules.minWidth ? `is ${m.width} px wide, under ${clipRules.minWidth} (record the whole window)` : null,
        (m.density ?? 2) !== clipRules.density ? `has density ${m.density}, not ${clipRules.density}` : null,
      ].filter(Boolean);
      if (why.length) problems.push(`${r.version} “${h.title}”: ${m.src} ${why.join("; ")}`);
    }
  }
  return problems;
}
