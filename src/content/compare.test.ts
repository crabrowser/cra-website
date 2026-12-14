import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { comparePage, rowGroups, rows, rivals } from "./compare.ts";

const publicDir = join(import.meta.dirname, "..", "..", "public");

/** Every string a comparison page shows, with where it came from. */
function texts() {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(comparePage)) out.push([`comparePage.${k}`, v]);
  for (const r of rows) out.push([`row ${r.key}`, r.label], [`row ${r.key} cra`, String(r.cra.value)], [`row ${r.key} cra note`, r.cra.note ?? ""]);
  for (const r of rivals) {
    out.push([`${r.slug} summary`, r.summary], [`${r.slug} moving`, r.moving]);
    r.pickThem.forEach((t, i) => out.push([`${r.slug} pickThem ${i}`, t]));
    r.pickCra.forEach((t, i) => out.push([`${r.slug} pickCra ${i}`, t]));
    for (const [k, v] of Object.entries(r.values)) out.push([`${r.slug} ${k}`, String(v.value)], [`${r.slug} ${k} note`, v.note ?? ""]);
  }
  return out;
}

test("every browser answers every row, so no page leaves out the questions it would lose on", () => {
  assert.ok(rivals.length > 0);
  for (const r of rivals) {
    assert.deepEqual(Object.keys(r.values).sort(), rows.map((x) => x.key).sort(), r.slug);
  }
});

test("every row sits in a group the table draws, and no row is listed twice", () => {
  const groups = new Set(rowGroups.map((g) => g.id));
  for (const r of rows) assert.ok(groups.has(r.group), r.key);
  assert.equal(new Set(rows.map((r) => r.key)).size, rows.length);
});

test("slugs are unique and URL-safe, and every browser has its icon in public/mockups/browsers", () => {
  assert.equal(new Set(rivals.map((r) => r.slug)).size, rivals.length);
  for (const r of rivals) {
    assert.match(r.slug, /^[a-z0-9-]+$/, r.slug);
    assert.ok(existsSync(join(publicDir, "mockups", "browsers", `${r.icon}.png`)), `${r.slug}: no ${r.icon}.png`);
  }
});

test("every browser's facts carry their sources and the date and version they were checked against", () => {
  for (const r of rivals) {
    assert.ok(r.sources.length > 0, r.slug);
    for (const s of r.sources) assert.match(s.url, /^https:\/\//, `${r.slug}: ${s.url}`);
    assert.match(r.checked.date, /^\d{4}-\d{2}-\d{2}$/, r.slug);
    assert.ok(r.checked.version.length > 0, r.slug);
    assert.ok(r.pickThem.length >= 2 && r.pickCra.length >= 2, `${r.slug}: both sides get their reasons`);
  }
});

test("no dashes in the copy (Victor, 14 Dec 2026: they read as AI)", () => {
  for (const [where, t] of texts()) assert.doesNotMatch(t, /[–—]/, where);
});
