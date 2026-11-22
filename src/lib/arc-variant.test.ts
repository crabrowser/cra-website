import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { arcVariantKey, arcVariantScript, pickArcVariant } from "./arc-variant.ts";
import { arcChecklist } from "../content/arc-checklist.ts";

test("?arc= forces the variant over a stored one and the coin", () => {
  assert.equal(pickArcVariant("?arc=b", "a", 0.1), "b");
  assert.equal(pickArcVariant("?arc=a", "b", 0.9), "a");
  assert.equal(pickArcVariant("?utm_source=x&arc=b", null, 0.1), "b");
  // Anything else in arc= is ignored.
  assert.equal(pickArcVariant("?arc=c", "a", 0.9), "a");
  assert.equal(pickArcVariant("?arc=bb", "a", 0.9), "a");
  assert.equal(pickArcVariant("?narc=b", "a", 0.9), "a");
});

test("a stored variant is kept", () => {
  for (const r of [0, 0.25, 0.5, 0.75, 0.999]) {
    assert.equal(pickArcVariant("", "a", r), "a");
    assert.equal(pickArcVariant("", "b", r), "b");
  }
});

test("an invalid stored value is replaced by a fresh draw", () => {
  for (const stored of ["", "c", "A", "true", "{}"]) {
    assert.equal(pickArcVariant("", stored, 0.1), "a");
    assert.equal(pickArcVariant("", stored, 0.9), "b");
  }
  assert.equal(pickArcVariant("", null, 0.49), "a");
  assert.equal(pickArcVariant("", null, 0.5), "b");
});

test("the coin splits about 50/50 over many draws", () => {
  const n = 20_000;
  let b = 0;
  for (let i = 0; i < n; i++) if (pickArcVariant("", null, Math.random()) === "b") b++;
  // Five standard deviations (0.5 / sqrt(n) ≈ 0.0035 each) either side.
  assert.ok(Math.abs(b / n - 0.5) < 0.018, `b share ${b / n}`);
});

/** Runs the inline script against a fake page; `storage` null means localStorage throws. */
function runScript(search: string, storage: Map<string, string> | null) {
  const attrs: Record<string, string> = {};
  const el = { setAttribute: (k: string, v: string) => (attrs[k] = v) };
  const localStorage = {
    getItem: (k: string) => {
      if (!storage) throw new Error("blocked");
      return storage.get(k) ?? null;
    },
    setItem: (k: string, v: string) => {
      if (!storage) throw new Error("blocked");
      storage.set(k, v);
    },
  };
  vm.runInNewContext(arcVariantScript("arc"), {
    document: { getElementById: (id: string) => (id === "arc" ? el : null) },
    location: { search },
    localStorage,
    Math,
  });
  return attrs["data-arc-variant"];
}

test("the inline script marks the wrapper and keeps the choice", () => {
  const storage = new Map<string, string>();
  const first = runScript("", storage);
  assert.ok(first === "a" || first === "b");
  assert.equal(storage.get(arcVariantKey), first);
  for (let i = 0; i < 20; i++) assert.equal(runScript("", storage), first);

  storage.set(arcVariantKey, "zzz");
  const replaced = runScript("", storage);
  assert.ok(replaced === "a" || replaced === "b");
  assert.equal(storage.get(arcVariantKey), replaced);

  assert.equal(runScript("?arc=b", storage), "b");
  assert.equal(storage.get(arcVariantKey), "b");
  assert.equal(runScript("?arc=a", storage), "a");
  assert.equal(storage.get(arcVariantKey), "a");

  // Storage blocked: still a variant.
  const blocked = runScript("", null);
  assert.ok(blocked === "a" || blocked === "b");
});

test("the checklist has no empty items and no repeats", () => {
  assert.ok(arcChecklist.heading.trim() && arcChecklist.lede.trim());
  assert.ok(arcChecklist.items.length >= 8);
  for (const item of [...arcChecklist.items, ...arcChecklist.missing]) {
    assert.ok(item.title.trim().length > 0, "an item without a title");
    assert.ok(item.line.trim().length > 0, `${item.title}: no line`);
    // No numbers-as-trust and no key caps: plain words only.
    assert.doesNotMatch(item.line, /[⌘⌥⇧⌃]/, `${item.title}: a shortcut in the line`);
  }
  const titles = arcChecklist.items.map((i) => i.title);
  assert.equal(new Set(titles).size, titles.length, "duplicate item");
  assert.match(arcChecklist.importLink.href, /^\/move-from-arc$/);
});
