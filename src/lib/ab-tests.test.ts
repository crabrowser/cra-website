import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { abTests, pickVariant, variantScript, withVariants, type AbTestName } from "./ab-tests.ts";

test("the live Arc test keeps the key, parameter and fields its data started with (22 Nov 2026)", () => {
  assert.deepEqual(
    { param: abTests.arc.param, key: abTests.arc.key, viewEvent: abTests.arc.viewEvent, viewProp: abTests.arc.viewProp, downloadProp: abTests.arc.downloadProp },
    { param: "arc", key: "cra-arc-section", viewEvent: "arc_test_view", viewProp: "variant", downloadProp: "arcVariant" },
  );
});

test("no two tests share a key, parameter, event or field (Phantom would merge them)", () => {
  const specs = Object.values(abTests);
  for (const field of ["param", "key", "viewEvent"] as const) {
    assert.equal(new Set(specs.map((s) => s[field])).size, specs.length, field);
  }
  const props = specs.flatMap((s) => [s.viewProp, s.downloadProp]);
  assert.equal(new Set([...props, "from"]).size, props.length + 1, "fields");
  for (const s of specs) assert.ok(Number.isFinite(Date.parse(s.start)) && /[+-]\d{2}:\d{2}$/.test(s.start), s.start);
});

test("?<param>= forces the side over a stored one and the coin, for its own test only", () => {
  assert.equal(pickVariant("arc", "?arc=b", "a", 0.1), "b");
  assert.equal(pickVariant("arc", "?arc=a", "b", 0.9), "a");
  assert.equal(pickVariant("arc", "?utm_source=x&arc=b", null, 0.1), "b");
  assert.equal(pickVariant("headline", "?arc=b&headline=b", null, 0.1), "b");
  assert.equal(pickVariant("arc", "?headline=b", "a", 0.9), "a");
  // Anything else is ignored.
  assert.equal(pickVariant("arc", "?arc=c", "a", 0.9), "a");
  assert.equal(pickVariant("arc", "?arc=bb", "a", 0.9), "a");
  assert.equal(pickVariant("arc", "?narc=b", "a", 0.9), "a");
});

test("a stored side is kept; an invalid one is replaced by a fresh draw", () => {
  for (const r of [0, 0.25, 0.5, 0.75, 0.999]) {
    assert.equal(pickVariant("arc", "", "a", r), "a");
    assert.equal(pickVariant("arc", "", "b", r), "b");
  }
  for (const stored of ["", "c", "A", "true", "{}"]) {
    assert.equal(pickVariant("arc", "", stored, 0.1), "a");
    assert.equal(pickVariant("arc", "", stored, 0.9), "b");
  }
  assert.equal(pickVariant("arc", "", null, 0.49), "a");
  assert.equal(pickVariant("arc", "", null, 0.5), "b");
});

/** Runs a test's inline script against a fake page; `storage` null means localStorage throws. */
function runScript(name: AbTestName, search: string, storage: Map<string, string> | null) {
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
  vm.runInNewContext(variantScript(name, "w"), {
    document: { getElementById: (id: string) => (id === "w" ? el : null) },
    location: { search },
    localStorage,
    Math,
  });
  return attrs["data-ab"];
}

test("the inline script marks the wrapper and keeps the choice, per test", () => {
  for (const name of Object.keys(abTests) as AbTestName[]) {
    const { key, param } = abTests[name];
    const storage = new Map<string, string>();
    const first = runScript(name, "", storage);
    assert.ok(first === "a" || first === "b");
    assert.equal(storage.get(key), first);
    for (let i = 0; i < 20; i++) assert.equal(runScript(name, "", storage), first);

    storage.set(key, "zzz");
    const replaced = runScript(name, "", storage);
    assert.ok(replaced === "a" || replaced === "b");
    assert.equal(storage.get(key), replaced);

    assert.equal(runScript(name, `?${param}=b`, storage), "b");
    assert.equal(storage.get(key), "b");
    assert.equal(runScript(name, `?${param}=a`, storage), "a");
    assert.equal(storage.get(key), "a");

    const blocked = runScript(name, "", null);
    assert.ok(blocked === "a" || blocked === "b");
  }
});

test("each test splits 50/50, and the two coins are independent", () => {
  const n = 20_000;
  const counts = { aa: 0, ab: 0, ba: 0, bb: 0 };
  for (let i = 0; i < n; i++) {
    const storage = new Map<string, string>();
    const arc = runScript("arc", "", storage);
    const headline = runScript("headline", "", storage);
    counts[`${arc}${headline}` as keyof typeof counts]++;
  }
  // Every cell near a quarter: five standard deviations (sqrt(.25·.75/n) ≈ 0.0031) either side.
  for (const [cell, c] of Object.entries(counts)) assert.ok(Math.abs(c / n - 0.25) < 0.016, `${cell} share ${c / n}`);
});

test("download events carry every test the visitor is in, and nothing for the rest", () => {
  const storage = new Map<string, string>([["cra-arc-section", "b"], ["cra-ab-headline", "a"], ["unrelated", "x"]]);
  const g = globalThis as Record<string, unknown>;
  g.localStorage = { getItem: (k: string) => storage.get(k) ?? null };
  try {
    assert.deepEqual(withVariants({ from: "button" }), { from: "button", arcVariant: "b", headlineVariant: "a" });
    storage.delete("cra-ab-headline");
    assert.deepEqual(withVariants({ from: "guide" }), { from: "guide", arcVariant: "b" });
    storage.clear();
    assert.deepEqual(withVariants({ from: "guide" }), { from: "guide" });
  } finally {
    delete g.localStorage;
  }
});
