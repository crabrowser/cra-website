/**
 * Deciding an A/B test on the site (docs: src/lib/ab-tests.ts; run with
 * `node --experimental-strip-types scripts/ab-result.mjs`). The rules are fixed before the test starts, so the answer can't be
 * talked into. Two looks (O'Brien–Fleming bounds, 5 % overall, so looking twice doesn't make false winners):
 *   - early, from day 7 (a whole week) while the sides are still short of visitors: a winner only at p < 0.005;
 *   - final, from day 7 once each side has the visitors needed to see the smallest difference worth acting on
 *     (25 %, 80 % power): a winner at p < 0.048, otherwise no difference.
 * Anything else is "keep running", whatever the numbers look like.
 * Imports nothing, so `node --test` and the script run it as it is.
 */

export type Side = { visitors: number; converted: number };

export type Verdict =
  | { kind: "keep-running"; why: string }
  | { kind: "broken-split"; why: string }
  | { kind: "winner"; winner: "a" | "b"; why: string }
  | { kind: "no-difference"; why: string };

export type Result = {
  rateA: number;
  rateB: number;
  /** b's rate over a's, minus one: +0.25 is b converting 25 % more. */
  lift: number;
  /** 95 % interval for rateB − rateA. */
  diffLow: number;
  diffHigh: number;
  /** Two-sided p-value of the two-proportion z-test. */
  p: number;
  /** p-value that the split itself is 50/50 (a sample ratio mismatch means the setup is broken). */
  splitP: number;
  /** Visitors each side needs to see the smallest worthwhile difference (`minLift`) 80 % of the time. */
  needed: number;
  verdict: Verdict;
};

/** Standard normal CDF (Abramowitz–Stegun 7.1.26 via erf, |error| < 1.5e-7). */
export function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

const Z_ALPHA = 1.959964; // two-sided 5 %
const Z_POWER = 0.841621; // 80 % power

/** Visitors per side to detect `rate` → `rate × (1 + minLift)` (two-sided 5 %, 80 % power). */
export function neededPerSide(rate: number, minLift: number): number {
  const p1 = rate;
  const p2 = Math.min(0.999, rate * (1 + minLift));
  const pBar = (p1 + p2) / 2;
  const num = Z_ALPHA * Math.sqrt(2 * pBar * (1 - pBar)) + Z_POWER * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  return Math.ceil((num * num) / ((p2 - p1) * (p2 - p1)));
}

/** Two-look O'Brien–Fleming bounds at about half and all of the planned visitors, 5 % overall. */
export const EARLY_P = 0.005;
export const FINAL_P = 0.048;

export function evaluate(a: Side, b: Side, days: number, opts: { minLift?: number; minDays?: number } = {}): Result {
  const minLift = opts.minLift ?? 0.25;
  const minDays = opts.minDays ?? 7;
  for (const s of [a, b]) {
    if (!(s.visitors >= 0 && s.converted >= 0 && s.converted <= s.visitors)) throw new Error("converted must be between 0 and visitors");
  }
  const rateA = a.visitors ? a.converted / a.visitors : 0;
  const rateB = b.visitors ? b.converted / b.visitors : 0;
  const lift = rateA ? rateB / rateA - 1 : 0;

  const pooled = a.visitors + b.visitors ? (a.converted + b.converted) / (a.visitors + b.visitors) : 0;
  const sePooled = Math.sqrt(pooled * (1 - pooled) * (1 / Math.max(1, a.visitors) + 1 / Math.max(1, b.visitors)));
  const z = sePooled ? (rateB - rateA) / sePooled : 0;
  const p = 2 * (1 - normalCdf(Math.abs(z)));
  const se = Math.sqrt((rateA * (1 - rateA)) / Math.max(1, a.visitors) + (rateB * (1 - rateB)) / Math.max(1, b.visitors));
  const diffLow = rateB - rateA - Z_ALPHA * se;
  const diffHigh = rateB - rateA + Z_ALPHA * se;

  const total = a.visitors + b.visitors;
  const splitZ = total ? (a.visitors - total / 2) / Math.sqrt(total / 4) : 0;
  const splitP = 2 * (1 - normalCdf(Math.abs(splitZ)));

  // The baseline the test is sized on: side a, or the pooled rate before a has enough visitors.
  const base = a.visitors >= 100 ? rateA : pooled || 0.26;
  const needed = neededPerSide(Math.max(0.01, Math.min(0.9, base)), minLift);

  let verdict: Verdict;
  if (total >= 200 && splitP < 0.001) {
    verdict = { kind: "broken-split", why: `the split is ${a.visitors} to ${b.visitors}, not 50/50 (p=${splitP.toExponential(1)}): check the setup before reading anything` };
  } else if (days < minDays) {
    verdict = { kind: "keep-running", why: `not decided yet: ${days} of ${minDays} days` };
  } else if (Math.min(a.visitors, b.visitors) < needed) {
    const smaller = Math.min(a.visitors, b.visitors);
    const daysLeft = smaller ? Math.ceil(((needed - smaller) * days) / smaller) : Infinity;
    if (p < EARLY_P) {
      const winner = rateB > rateA ? "b" : "a";
      verdict = { kind: "winner", winner, why: `${winner} converts better, clear already at the early look (p=${p.toFixed(4)} < ${EARLY_P})` };
    } else {
      verdict = { kind: "keep-running", why: `no clear winner at the early look (p=${p.toFixed(3)}, needs < ${EARLY_P}); final look at ${needed} visitors per side (${smaller} now), about ${daysLeft} more days` };
    }
  } else if (p < FINAL_P) {
    const winner = rateB > rateA ? "b" : "a";
    verdict = { kind: "winner", winner, why: `${winner} converts better (p=${p.toFixed(3)} < ${FINAL_P})` };
  } else {
    verdict = { kind: "no-difference", why: `no difference of ${Math.round(minLift * 100)} % or more (p=${p.toFixed(2)}); pick on other grounds` };
  }
  return { rateA, rateB, lift, diffLow, diffHigh, p, splitP, needed, verdict };
}
