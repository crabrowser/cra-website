import assert from "node:assert/strict";
import { test } from "node:test";
import { blogRedirects } from "./blog-redirects.ts";
import { sitemapRoutes } from "./sitemap-routes.ts";

test("a replaced blog post redirects to a page that is in the sitemap", () => {
  const listed = new Set(sitemapRoutes.map((r) => r.path));
  for (const [slug, to] of Object.entries(blogRedirects)) {
    assert.ok(listed.has(to), `/blog/${slug} redirects to ${to}, which isn't in the sitemap`);
  }
});

test("the Arc shutdown post goes to /arc-shutting-down", () => {
  assert.equal(blogRedirects["is-arc-browser-shutting-down-yes-on-22-december-2026"], "/arc-shutting-down");
});
