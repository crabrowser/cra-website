import assert from "node:assert/strict";
import { test } from "node:test";
import { staticCacheHeaders } from "./static-cache.ts";

/** The pattern in a source, `/:folder(…)/:file(…)`, as Next matches it. */
const matcher = (source: string) => new RegExp(`^${source.replace(/:(folder|file)/g, "")}$`);
const maxAge = (path: string) => {
  const rule = staticCacheHeaders.find((r) => matcher(r.source).test(path));
  return rule ? Number(/max-age=(\d+)/.exec(rule.headers[0].value)?.[1]) : null;
};

test("icons and portraits stay in the browser for 30 days, release clips for one", () => {
  assert.equal(maxAge("/mockups/favicons/github.png"), 30 * 86400);
  assert.equal(maxAge("/love/chriscoyier.jpg"), 30 * 86400);
  assert.equal(maxAge("/download/cra-icon.png"), 30 * 86400);
  assert.equal(maxAge("/releases/1.0.5/folder.mp4"), 86400);
  assert.equal(maxAge("/hero/cra-take-poster.jpg"), 86400);
  assert.equal(maxAge("/manifest.webmanifest"), 86400);
  assert.equal(maxAge("/icon.svg"), 86400);
  assert.equal(maxAge("/sheets/love-d604723e.webp"), 365 * 86400);
});

test("pages are never kept, also where a folder of files has the page's name", () => {
  for (const page of ["/", "/download", "/iphone", "/love", "/features", "/brand", "/boosts", "/boosts/youtube", "/release-notes/1-0-5"]) assert.equal(maxAge(page), null, page);
});
