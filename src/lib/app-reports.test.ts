import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCheckIn, readableCheckIn } from "./app-reports.ts";

/** What CraCore's InstallCheckIn.json() writes (SharingTests.aCheckInHoldsOnlyTheIDVersionAndChip, cra repo). */
const fromTheApp = { arch: "arm64", id: "11111111-1111-4111-8111-111111111111", version: "0.1.49" };

test("takes the app's check-in", () => {
  assert.deepEqual(parseCheckIn(fromTheApp), fromTheApp);
  assert.deepEqual(parseCheckIn({ ...fromTheApp, arch: "x86_64" })?.arch, "x86_64");
});

test("one Mac is one id, however its case is written", () => {
  assert.equal(parseCheckIn({ ...fromTheApp, id: "5b0fa1c2-1111-4111-8111-111111111111" })?.id, "5B0FA1C2-1111-4111-8111-111111111111");
});

test("refuses anything beyond the id, version and chip", () => {
  assert.equal(parseCheckIn({ ...fromTheApp, macOS: "26.7" }), null);
  assert.equal(parseCheckIn({ ...fromTheApp, email: "someone@example.com" }), null);
  assert.equal(parseCheckIn({ id: fromTheApp.id, version: "0.1.49" }), null);
});

test("refuses a check-in whose fields aren't what the app sends", () => {
  assert.equal(parseCheckIn({ ...fromTheApp, id: "not-a-uuid" }), null);
  assert.equal(parseCheckIn({ ...fromTheApp, version: "<script>" }), null);
  assert.equal(parseCheckIn({ ...fromTheApp, arch: "ppc" }), null);
  assert.equal(parseCheckIn([fromTheApp]), null);
  assert.equal(parseCheckIn(null), null);
});

test("Phantom shows the version and the chip", () => {
  assert.deepEqual(readableCheckIn(parseCheckIn(fromTheApp)!), { Version: "0.1.49", Chip: "Apple silicon" });
});
