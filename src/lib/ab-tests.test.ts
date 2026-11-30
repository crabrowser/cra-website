import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { abTests, pickVariant, retired, variantScript, withVariants, type AbTestName } from "./ab-tests.ts";

/** Two tests as they'd be registered, for the behaviour below. */
const fixtures = {
  one: { param: "one", key: "cra-ab-one", viewEvent: "one_test_view", viewProp: "one", downloadProp: "oneVariant", start: "2026-12-01T12:00+01:00", a: "a", b: "b" },
  two: { param: "two", key: "cra-ab-two", viewEvent: "two_test_view", viewProp: "two", downloadProp: "twoVariant", start: "2026-12-01T12:00+01:00", a: "a", b: "b" },
};

/** The registry as the site has it, before the fixtures go in below. */
const live = { ...abTests };

const lockedFields = (name: string) => {
  const { param, key, viewEvent, viewProp, downloadProp, phantomFilter, minLift } = live[name];
  return { param, key, viewEvent, viewProp, downloadProp, phantomFilter, minLift };
};

test("the live tests keep the key, parameter, fields and reading rules their data started with (30 Nov 2026)", () => {
  assert.deepEqual(Object.keys(live).sort(), ["hero", "phone"]);
  assert.deepEqual(lockedFields("hero"), { param: "hero", key: "cra-ab-hero", viewEvent: "hero_test_view", viewProp: "hero", downloadProp: "heroVariant", phantomFilter: undefined, minLift: undefined });
  assert.deepEqual(lockedFields("phone"), { param: "phone", key: "cra-ab-phone", viewEvent: "phone_test_view", viewProp: "phone", downloadProp: "phoneVariant", phantomFilter: "", minLift: 0.5 });
});

test("no live test reuses an ended test's field, key or parameter (their data is still in Phantom)", () => {
  for (const s of Object.values(live)) {
    for (const f of [s.viewProp, s.downloadProp]) assert.ok(!(retired.fields as readonly string[]).includes(f), f);
    assert.ok(!(retired.keys as readonly string[]).includes(s.key), s.key);
    assert.ok(!(retired.params as readonly string[]).includes(s.param), s.param);
  }
});

test("no two tests share a key, parameter, event or field (Phantom would merge them)", () => {
  const specs = [...Object.values(live), ...Object.values(fixtures)];
  for (const field of ["param", "key", "viewEvent"] as const) {
    assert.equal(new Set(specs.map((s) => s[field])).size, specs.length, field);
  }
  const props = specs.flatMap((s) => [s.viewProp, s.downloadProp]);
  // The site's other event fields (lib/track.ts) are taken too.
  const others = ["from", "place", "at", "section", "action", "platform"];
  assert.equal(new Set([...props, ...others]).size, props.length + others.length, "fields");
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

Object.assign(abTests, fixtures);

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
  for (const name of Object.keys(fixtures) as AbTestName[]) {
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
    const one = runScript("one", "", storage);
    const two = runScript("two", "", storage);
    counts[`${one}${two}` as keyof typeof counts]++;
  }
  // Every cell near a quarter: five standard deviations (sqrt(.25·.75/n) ≈ 0.0031) either side.
  for (const [cell, c] of Object.entries(counts)) assert.ok(Math.abs(c / n - 0.25) < 0.016, `${cell} share ${c / n}`);
});

test("download events carry every test the visitor is in, and nothing for the rest", () => {
  const storage = new Map<string, string>([["cra-ab-one", "b"], ["cra-ab-two", "a"], ["cra-arc-section", "a"], ["unrelated", "x"]]);
  const g = globalThis as Record<string, unknown>;
  g.localStorage = { getItem: (k: string) => storage.get(k) ?? null };
  try {
    assert.deepEqual(withVariants({ from: "button" }), { from: "button", oneVariant: "b", twoVariant: "a" });
    storage.delete("cra-ab-two");
    assert.deepEqual(withVariants({ from: "guide" }), { from: "guide", oneVariant: "b" });
    storage.clear();
    assert.deepEqual(withVariants({ from: "guide" }), { from: "guide" });
  } finally {
    delete g.localStorage;
  }
});
