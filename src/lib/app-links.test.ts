import assert from "node:assert/strict";
import { test } from "node:test";
import { appLinkEvent, appLinkTarget } from "./app-links.ts";

const fromTheCard = (link: string) => new URLSearchParams({ utm_source: "cra-app", utm_campaign: link });

test("each of the app's links goes on to its GitHub page", () => {
  assert.equal(appLinkTarget("star"), "https://github.com/VictorKildahl/cra");
  assert.equal(appLinkTarget("sponsor"), "https://github.com/sponsors/VictorKildahl");
});

test("a link the app doesn't have goes nowhere", () => {
  assert.equal(appLinkTarget("toString"), undefined);
  assert.equal(appLinkTarget("https://evil.example"), undefined);
  assert.equal(appLinkTarget(""), undefined);
});

test("a click in the app is counted with its link and button", () => {
  assert.deepEqual(appLinkEvent("star", fromTheCard("updated-card")), { link: "star", button: "updated-card" });
  assert.deepEqual(appLinkEvent("star", fromTheCard("help-menu")), { link: "star", button: "help-menu" });
  assert.deepEqual(appLinkEvent("sponsor", fromTheCard("updated-card")), { link: "sponsor", button: "updated-card" });
});

test("a visit that isn't from the app isn't counted", () => {
  assert.equal(appLinkEvent("star", new URLSearchParams()), null);
  assert.equal(appLinkEvent("star", new URLSearchParams({ utm_source: "x", utm_campaign: "updated-card" })), null);
});

test("a button name that isn't one is counted as unknown", () => {
  assert.deepEqual(appLinkEvent("star", fromTheCard("<script>")), { link: "star", button: "unknown" });
  assert.deepEqual(appLinkEvent("star", new URLSearchParams({ utm_source: "cra-app" })), { link: "star", button: "unknown" });
});
