import assert from "node:assert/strict";
import { test } from "node:test";
import { marqueeLayout } from "./marquee.ts";

/**
 * Lays out a Marquee the way flexbox does: the strip holds two copies of the items, each copy holds
 * the items with its own column gap and right padding, and the strip puts its own gap between the
 * copies. The animation moves the strip by half its width, so the loop is seamless only when that
 * half lands exactly where the second copy starts.
 */
function seamOf(itemWidths: number[], gap: number) {
  const { strip, copy } = marqueeLayout(gap);
  const px = (v: string | undefined) => (v ? Number.parseFloat(v) : 0);
  const copyWidth =
    itemWidths.reduce((a, b) => a + b, 0) +
    px(copy.columnGap) * (itemWidths.length - 1) +
    px(copy.paddingRight);
  const stripGap = px(strip.columnGap);
  const stripWidth = 2 * copyWidth + stripGap;
  const secondCopyStarts = copyWidth + stripGap;
  return secondCopyStarts - stripWidth / 2;
}

// https://github.com/VictorKildahl/cra/issues/1381: with the gap between the two copies, the
// strip moved 2971 px per loop while one loop was 2983 px, so it jumped 12 px at every wrap.
test("the loop's half-width shift lands on the second copy (#1381)", () => {
  assert.equal(seamOf([130, 180, 120, 118.5], 24), 0);
  assert.equal(seamOf([88, 92, 104], 20), 0);
});

test("the gap after the last item matches the gaps between items", () => {
  const { copy } = marqueeLayout(24);
  assert.equal(copy.columnGap, "24px");
  assert.equal(copy.paddingRight, "24px");
});

test("a duration is set on the strip itself, where @theme inline can't override it", () => {
  assert.equal(marqueeLayout(24, 160).strip.animationDuration, "160s");
  assert.equal(marqueeLayout(24).strip.animationDuration, undefined);
});
