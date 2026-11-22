import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, neededPerSide, normalCdf } from "./ab-stats.ts";

test("the normal CDF matches known values", () => {
  assert.ok(Math.abs(normalCdf(0) - 0.5) < 1e-6);
  assert.ok(Math.abs(normalCdf(1.959964) - 0.975) < 1e-5);
  assert.ok(Math.abs(normalCdf(-1.644854) - 0.05) < 1e-5);
});

test("the sample size matches the textbook figure", () => {
  // 26 % → 32.5 % (a 25 % lift), two-sided 5 %, 80 % power: about 790 per side.
  const n = neededPerSide(0.26, 0.25);
  assert.ok(n > 700 && n < 900, `n=${n}`);
  // A smaller lift needs many more.
  assert.ok(neededPerSide(0.26, 0.1) > 4 * n);
});

test("too early is never a verdict, however big the gap", () => {
  const r = evaluate({ visitors: 200, converted: 40 }, { visitors: 200, converted: 80 }, 5);
  assert.equal(r.verdict.kind, "keep-running");
  assert.match(r.verdict.why, /5 of 14 days/);
});

test("a clear winner once the test has run its course", () => {
  const r = evaluate({ visitors: 1000, converted: 260 }, { visitors: 1000, converted: 340 }, 14);
  assert.equal(r.verdict.kind, "winner");
  assert.equal(r.verdict.kind === "winner" && r.verdict.winner, "b");
  assert.ok(r.p < 0.001);
  assert.ok(r.diffLow > 0 && r.diffHigh > r.diffLow);
  assert.ok(Math.abs(r.lift - (0.34 / 0.26 - 1)) < 1e-9);
});

test("no difference when the two sides convert alike", () => {
  const r = evaluate({ visitors: 1000, converted: 260 }, { visitors: 1000, converted: 265 }, 21);
  assert.equal(r.verdict.kind, "no-difference");
  assert.ok(r.diffLow < 0 && r.diffHigh > 0);
});

test("a lopsided split means the setup is broken, not that a side won", () => {
  const r = evaluate({ visitors: 1200, converted: 300 }, { visitors: 800, converted: 260 }, 21);
  assert.equal(r.verdict.kind, "broken-split");
});

test("bad input is refused", () => {
  assert.throws(() => evaluate({ visitors: 10, converted: 11 }, { visitors: 10, converted: 1 }, 14));
});
