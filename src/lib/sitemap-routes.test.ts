import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { sitemapExcluded, sitemapRoutes } from "./sitemap-routes.ts";

const appDir = join(import.meta.dirname, "..", "app");

/** Every page.tsx under src/app without a dynamic segment, as its route path. */
function staticPages(dir = appDir, prefix = ""): { path: string; file: string }[] {
  const out: { path: string; file: string }[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name.startsWith("[") || entry.name.startsWith("_") || entry.name.startsWith("(") || entry.name === "api") continue;
      out.push(...staticPages(join(dir, entry.name), `${prefix}/${entry.name}`));
    } else if (entry.name === "page.tsx") {
      out.push({ path: prefix || "/", file: join(dir, entry.name) });
    }
  }
  return out;
}

test("every indexable page is in the sitemap, so Google finds pages like /benchmarks that only the home page links to", () => {
  const listed = new Set(sitemapRoutes.map((r) => r.path));
  const missing = staticPages()
    .filter((p) => !/noIndex:\s*true/.test(readFileSync(p.file, "utf8")))
    .filter((p) => !sitemapExcluded.includes(p.path))
    .filter((p) => !listed.has(p.path))
    .map((p) => p.path);
  assert.deepEqual(missing, []);
});

test("the sitemap lists no page twice and no page that is noindex or gone", () => {
  const pages = new Map(staticPages().map((p) => [p.path, p.file]));
  const paths = sitemapRoutes.map((r) => r.path);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    const file = pages.get(path);
    assert.ok(file, `${path} has no page`);
    assert.doesNotMatch(readFileSync(file, "utf8"), /noIndex:\s*true/, `${path} is noindex`);
  }
});
