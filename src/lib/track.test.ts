import assert from "node:assert/strict";
import { test } from "node:test";
import { statSync } from "node:fs";
import { sectionAt } from "./track.ts";

const page = [
  { id: "hero", top: -900, bottom: 100 },
  { id: "love", top: 100, bottom: 600 },
  { id: "", top: 600, bottom: 700 },
  { id: "features", top: 700, bottom: 2000 },
];

test("a download names the section across the middle of the viewport", () => {
  assert.equal(sectionAt(page, 800), "love");
  assert.equal(sectionAt(page, 1600), "features");
  assert.equal(sectionAt(page, 100), "hero");
});

test("between sections, in one without an id, or on a page without any, there is no section", () => {
  assert.equal(sectionAt(page, 1300), undefined);
  assert.equal(sectionAt([], 800), undefined);
  assert.equal(sectionAt([{ id: "x", top: 500, bottom: 900 }], 800), undefined);
});

test("the hero test's clip, poster and phone size are in public/hero and stay light", () => {
  const kb = (f: string) => statSync(new URL(`../../public/hero/${f}`, import.meta.url)).size / 1024;
  assert.ok(kb("cra-take-2240.mp4") < 3500, "desktop clip");
  assert.ok(kb("cra-take-1280.mp4") < 1500, "phone clip");
  assert.ok(kb("cra-take-poster.jpg") < 300, "poster");
});
