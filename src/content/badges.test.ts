import assert from "node:assert/strict";
import { test } from "node:test";
import { BADGES } from "./badges.ts";

// https://github.com/VictorKildahl/cra/issues/1381: the footer's marquee draws every badge twice and
// loops by sliding half its width. A badge without its size took no room (or the wrong room) until
// its lazy image loaded, and the duplicate copy loads later than the first, so the two copies were
// different widths and the strip jumped. Each badge's box comes from its own width and height.
test("every badge has its image's width and height, so its box doesn't wait for the image (#1381)", () => {
  for (const badge of BADGES) {
    assert.ok(Number.isFinite(badge.width) && badge.width! > 0, `${badge.alt}: width`);
    assert.ok(Number.isFinite(badge.height) && badge.height! > 0, `${badge.alt}: height`);
  }
});

test("each directory's badge is listed once", () => {
  assert.equal(new Set(BADGES.map((b) => b.href)).size, BADGES.length);
});
